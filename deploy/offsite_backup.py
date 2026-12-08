#!/usr/bin/env python3
"""Off-site copy of the Academy backup to Cloudflare R2 (S3 API, standard library only).

Runs after the nightly local backup (/usr/local/bin/academy-backup, 03:30):
  * every day: database + config.env, encrypted, kept 30 days     -> daily/<date>.tar.enc
  * once a week (or when none is newer than 7 days): the media,   -> media/<date>.tar.gz.enc (only the latest is kept)
Everything is encrypted on the server before it leaves (openssl AES-256, key in /etc/academy-backup.key — keep a copy
of that key outside the server, without it the copies cannot be opened). Credentials: /etc/academy-backup.env
(R2_ENDPOINT, R2_BUCKET, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY; the token may write only to that bucket).

Install (as root):
  cp deploy/offsite_backup.py /usr/local/bin/academy-offsite && chmod 755 /usr/local/bin/academy-offsite
  echo '30 4 * * * root /usr/local/bin/academy-offsite >> /var/log/academy-offsite.log 2>&1' > /etc/cron.d/academy-offsite
Restore: download the object, then
  openssl enc -d -aes-256-cbc -pbkdf2 -iter 200000 -pass file:academy-backup.key -in X.tar.enc | tar -x
"""
import datetime
import hashlib
import hmac
import http.client
import os
import re
import subprocess
import sys
import tarfile
import tempfile
import time
import urllib.parse
import xml.etree.ElementTree as ET

import socket
# the R2 token may be used only from the server's IPv4 address: never connect over IPv6
_gai = socket.getaddrinfo
socket.getaddrinfo = lambda host, port, family=0, *a, **k: _gai(host, port, socket.AF_INET, *a, **k)

LOCAL = '/var/backups/academy'
KEY = '/etc/academy-backup.key'
ENV = '/etc/academy-backup.env'
DAILY_DAYS = 30
PART = 64 * 1024 * 1024


def env():
    d = {}
    for line in open(ENV):
        if '=' in line and not line.startswith('#'):
            k, v = line.strip().split('=', 1)
            d[k] = v
    return d


class R2:
    def __init__(self, cfg):
        u = urllib.parse.urlsplit(cfg['R2_ENDPOINT'])
        self.host, self.bucket = u.netloc, cfg['R2_BUCKET']
        self.ak, self.sk = cfg['R2_ACCESS_KEY_ID'], cfg['R2_SECRET_ACCESS_KEY']

    def _sign(self, method, path, query, headers):
        now = datetime.datetime.now(datetime.timezone.utc)
        amz, day = now.strftime('%Y%m%dT%H%M%SZ'), now.strftime('%Y%m%d')
        headers.update({'host': self.host, 'x-amz-date': amz, 'x-amz-content-sha256': 'UNSIGNED-PAYLOAD'})
        q = '&'.join(f'{urllib.parse.quote(k, safe="-_.~")}={urllib.parse.quote(str(v), safe="-_.~")}'
                     for k, v in sorted(query.items()))
        names = sorted(h.lower() for h in headers)
        canon_h = ''.join(f'{n}:{str(headers[n]).strip()}\n' for n in names)
        signed = ';'.join(names)
        req = '\n'.join([method, urllib.parse.quote(path), q, canon_h, signed, 'UNSIGNED-PAYLOAD'])
        scope = f'{day}/auto/s3/aws4_request'
        sts = '\n'.join(['AWS4-HMAC-SHA256', amz, scope, hashlib.sha256(req.encode()).hexdigest()])
        k = ('AWS4' + self.sk).encode()
        for part in (day, 'auto', 's3', 'aws4_request'):
            k = hmac.new(k, part.encode(), hashlib.sha256).digest()
        sig = hmac.new(k, sts.encode(), hashlib.sha256).hexdigest()
        headers['authorization'] = f'AWS4-HMAC-SHA256 Credential={self.ak}/{scope}, SignedHeaders={signed}, Signature={sig}'
        return q

    def call(self, method, key='', query=None, body=b'', ok=(200, 204)):
        query = query or {}
        path = f'/{self.bucket}' + (f'/{key}' if key else '')
        headers = {'content-length': str(len(body))}
        q = self._sign(method, path, query, headers)
        for attempt in range(5):
            try:
                c = http.client.HTTPSConnection(self.host, timeout=300)
                c.request(method, urllib.parse.quote(path) + (f'?{q}' if q else ''), body=body, headers=headers)
                r = c.getresponse()
                data = r.read()
                if r.status in ok:
                    return r, data
                if r.status < 500:
                    raise RuntimeError(f'{method} {key}: {r.status} {data[:300]!r}')
            except (OSError, http.client.HTTPException) as e:
                if attempt == 4:
                    raise RuntimeError(f'{method} {key}: {e}')
            time.sleep(5 * (attempt + 1))
            headers = {'content-length': str(len(body))}
            q = self._sign(method, path, query, headers)
        raise RuntimeError(f'{method} {key}: failed')

    def put_file(self, key, path):
        size = os.path.getsize(path)
        if size <= PART:
            with open(path, 'rb') as f:
                self.call('PUT', key, body=f.read())
            return
        _, data = self.call('POST', key, {'uploads': ''})
        uid = re.search(rb'<UploadId>([^<]+)</UploadId>', data).group(1).decode()
        parts = []
        try:
            with open(path, 'rb') as f:
                n = 0
                while True:
                    chunk = f.read(PART)
                    if not chunk:
                        break
                    n += 1
                    r, _ = self.call('PUT', key, {'partNumber': n, 'uploadId': uid}, body=chunk)
                    parts.append((n, r.getheader('ETag')))
            xml = '<CompleteMultipartUpload>' + ''.join(
                f'<Part><PartNumber>{n}</PartNumber><ETag>{e}</ETag></Part>' for n, e in parts) + '</CompleteMultipartUpload>'
            self.call('POST', key, {'uploadId': uid}, body=xml.encode())
        except Exception:
            self.call('DELETE', key, {'uploadId': uid}, ok=(200, 204, 404))
            raise

    def list(self, prefix):
        out, token = [], None
        while True:
            q = {'list-type': '2', 'prefix': prefix}
            if token:
                q['continuation-token'] = token
            _, data = self.call('GET', '', q)
            root = ET.fromstring(data)
            ns = root.tag.split('}')[0] + '}' if root.tag.startswith('{') else ''
            for c in root.findall(f'{ns}Contents'):
                out.append((c.find(f'{ns}Key').text, int(c.find(f'{ns}Size').text)))
            token = root.findtext(f'{ns}NextContinuationToken')
            if not token:
                return out


def encrypt(src, dst):
    subprocess.run(['openssl', 'enc', '-aes-256-cbc', '-pbkdf2', '-iter', '200000', '-salt',
                    '-pass', f'file:{KEY}', '-in', src, '-out', dst], check=True)


def main():
    days = sorted(d for d in os.listdir(LOCAL) if re.fullmatch(r'\d{4}-\d{2}-\d{2}', d))
    if not days:
        sys.exit('no local backup')
    day = days[-1]
    src = os.path.join(LOCAL, day)
    r2 = R2(env())
    log = lambda m: print(time.strftime('%Y-%m-%d %H:%M:%S'), m, flush=True)
    with tempfile.TemporaryDirectory(dir='/var/tmp') as tmp:
        tar = os.path.join(tmp, 'daily.tar')
        with tarfile.open(tar, 'w') as t:
            for name in ('academy.sqlite3', 'config.env'):
                if os.path.exists(os.path.join(src, name)):
                    t.add(os.path.join(src, name), arcname=name)
        encrypt(tar, tar + '.enc')
        r2.put_file(f'daily/{day}.tar.enc', tar + '.enc')
        log(f'daily/{day}.tar.enc {os.path.getsize(tar + ".enc")} bytes')
        cutoff = (datetime.date.fromisoformat(day) - datetime.timedelta(days=DAILY_DAYS)).isoformat()
        for k, _ in r2.list('daily/'):
            m = re.search(r'(\d{4}-\d{2}-\d{2})', k)
            if m and m.group(1) < cutoff:
                r2.call('DELETE', k, ok=(200, 204, 404))
                log(f'removed {k}')
        media = r2.list('media/')
        newest = max((re.search(r'(\d{4}-\d{2}-\d{2})', k).group(1) for k, _ in media if re.search(r'\d{4}-\d{2}-\d{2}', k)), default='')
        week_ago = (datetime.date.fromisoformat(day) - datetime.timedelta(days=7)).isoformat()
        mt = os.path.join(src, 'media.tar.gz')
        if (not newest or newest <= week_ago or '--media' in sys.argv) and os.path.exists(mt):
            encrypt(mt, os.path.join(tmp, 'media.enc'))
            key = f'media/{day}.tar.gz.enc'
            r2.put_file(key, os.path.join(tmp, 'media.enc'))
            log(f'{key} {os.path.getsize(os.path.join(tmp, "media.enc"))} bytes')
            for k, _ in media:
                if k != key:
                    r2.call('DELETE', k, ok=(200, 204, 404))
                    log(f'removed {k}')
    log('offsite ok')


if __name__ == '__main__':
    main()
