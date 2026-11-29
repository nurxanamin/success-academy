"""Create (or delete) fictitious test participants through the real registration API.

  python3 -I tools/seed_demo.py            # 100 participants, each joined by someone's personal link
  python3 -I tools/seed_demo.py --delete   # remove every test record created by this script

Every record it creates is marked with a 'seed-' submission key, so --delete removes only test data.
The server must be running (./run.sh). Admin login is read from config.env.
"""
import json
import random
import secrets
import sqlite3
import sys
import urllib.error
import urllib.request
from datetime import datetime, timedelta, timezone
from http.cookiejar import CookieJar
from pathlib import Path
from urllib.parse import urlencode

ROOT = Path(__file__).resolve().parent.parent
COUNT = 100
FIRST = ['Elvin', 'Aysel', 'Rauf', 'Nigar', 'Orxan', 'Günay', 'Tural', 'Leyla', 'Kamran', 'Səbinə', 'Fərid', 'Ülviyyə',
         'Rəşad', 'Nərmin', 'Emil', 'Aytən', 'Vüsal', 'Sevinc', 'Murad', 'Lalə', 'Anar', 'Xədicə', 'Elşən', 'Könül',
         'Nicat', 'Zəhra', 'Samir', 'Aynur', 'Cavid', 'Fidan']
LAST = ['Məmmədov', 'Əliyev', 'Həsənov', 'Hüseynov', 'Quliyev', 'İsmayılov', 'Abbasov', 'Rzayev', 'Kərimov', 'Nəsirov',
        'Babayev', 'Cəfərov', 'Səfərov', 'Vəliyev', 'Orucov', 'Bayramov', 'Qasımov', 'Zeynalov', 'Mustafayev', 'Sadıqov']
FATHER = ['Əli', 'Vaqif', 'Elçin', 'Rasim', 'Tofiq', 'Şahin', 'Nazim', 'İlqar', 'Arif', 'Fikrət', 'Zaur', 'Rövşən']
FEMALE = {'Aysel', 'Nigar', 'Günay', 'Leyla', 'Səbinə', 'Ülviyyə', 'Nərmin', 'Aytən', 'Sevinc', 'Lalə', 'Xədicə',
          'Könül', 'Zəhra', 'Aynur', 'Fidan'}


def config():
    env = {}
    path = ROOT / 'config.env'
    if path.exists():
        for line in path.read_text().splitlines():
            if '=' in line and not line.lstrip().startswith('#'):
                k, v = line.split('=', 1)
                env[k.strip()] = v.strip()
    return env


class Http:
    def __init__(self, base):
        self.base = base
        self.opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(CookieJar()))

    def post(self, path, body, bearer=None, form=False):
        data = urlencode(body).encode() if form else json.dumps(body).encode()
        req = urllib.request.Request(self.base + path, data=data, method='POST')
        req.add_header('Content-Type', 'application/x-www-form-urlencoded' if form else 'application/json')
        if bearer:
            req.add_header('Authorization', 'Bearer ' + bearer)
        try:
            with self.opener.open(req, timeout=15) as res:
                text = res.read().decode()
                return res.status, (json.loads(text) if not form else text)
        except urllib.error.HTTPError as err:
            return err.code, err.read().decode()


def person(i, rnd):
    first, last = rnd.choice(FIRST), rnd.choice(LAST)
    if first in FEMALE and last.endswith('ov') or first in FEMALE and last.endswith('yev'):
        last += 'a'
    father = rnd.choice(FATHER)
    middle = father + (' qızı' if first in FEMALE else ' oğlu')
    handle = f'{first}.{last}{i}'.lower().replace('ə', 'e').replace('ı', 'i').replace('ö', 'o').replace('ü', 'u') \
        .replace('ş', 's').replace('ç', 'c').replace('ğ', 'g').replace('İ', 'i').replace('i̇', 'i')
    phone = f'+994 {rnd.choice(["50", "51", "55", "70", "77"])} {900 + i // 100:03d} {i % 100:02d} {rnd.randint(10, 99)}'
    socials = {'instagram': '', 'tiktok': '', 'facebook': ''}
    for key in rnd.sample(list(socials), rnd.randint(1, 3)):
        socials[key] = '@' + handle if key != 'facebook' else 'facebook.com/' + handle
    return {'lastName': last, 'firstName': first, 'middleName': middle, 'phone': phone,
            'whatsapp': phone.replace(' ', ''), 'telegram': '@' + handle, 'email': handle + '@example.com', 'birthDate': f'19{70 + len(handle) % 30}-0{1 + len(handle) % 9}-1{len(handle) % 9}', 'country': 'AZ', **socials}


def seed():
    env = config()
    base = env.get('ACADEMY_PUBLIC_URL', 'http://localhost:8080').rstrip('/')
    admin = Http(base)
    status, _ = admin.post('/signin', {'login': env.get('ACADEMY_ADMIN_LOGIN', 'owner'),
                                       'password': env.get('ACADEMY_ADMIN_PASSWORD', ''), 'return_to': '/admin'}, form=True)
    if status not in (200, 303):
        sys.exit(f'Admin login failed ({status}). Is the server running and config.env correct?')
    rnd = random.Random(2026)
    owner_key = secrets.token_hex(32)
    status, data = admin.post('/api/academy/owner-profile', dict(
        person(0, rnd), lastName='Təşkilatçı', firstName='Test', middleName='Admin oğlu', email='teskilatci@example.com',
        sponsorCode='', submissionKey='seed-owner', issuerKey=owner_key))
    if status == 409:
        # A real organizer profile exists: attach the test participants under it, never change it.
        req = urllib.request.Request(base + '/api/academy/session')
        with admin.opener.open(req, timeout=15) as res:
            me = json.loads(res.read().decode())['member']
        root_name = f"{me['lastName']} {me['firstName']}"
        print(f'Using the existing organizer profile as the root: {root_name}')
    elif status != 200:
        sys.exit(f'Organizer profile not created ({status}: {data}).')
    else:
        root_name = 'Təşkilatçı Test'
    members = [{'name': root_name, 'key': owner_key, 'admin': True, 'depth': 1}]
    for i in range(1, COUNT + 1):
        # Prefer recent and deeper members a little, so the tree gets both width and depth.
        weights = [1 + m['depth'] * 0.6 + (k / len(members)) * 2 for k, m in enumerate(members)]
        sponsor = rnd.choices(members, weights)[0]
        status, inv = admin.post('/api/admin/invite', {'requestKey': f'seed-{i}'}) if sponsor['admin'] else \
            admin.post('/api/academy/invitations', {'purpose': 'registration', 'requestKey': f'seed-{i}'}, bearer=sponsor['key'])
        if status != 200:
            sys.exit(f'Invitation {i} failed: {status} {inv}')
        key = secrets.token_hex(32)
        p = person(i, rnd)
        status, reg = Http(base).post('/api/academy/register', dict(p, sponsorCode=inv['token'], submissionKey=f'seed-{i}',
                                                                    issuerKey=key))
        if status != 200:
            sys.exit(f'Registration {i} failed: {status} {reg}')
        members.append({'name': f"{p['lastName']} {p['firstName']}", 'key': key, 'admin': False, 'depth': sponsor['depth'] + 1})
        print(f"{i:3d}. {p['lastName']} {p['firstName']:<8} <- {sponsor['name']}")
    spread_dates()
    depth = max(m['depth'] for m in members)
    print(f'\n{COUNT} test participants created (+ test organizer). Tree depth: {depth} levels.')
    print(f'Open {base}/admin  ·  remove later with: python3 -I tools/seed_demo.py --delete')


def db_path():
    env = config()
    db = Path(env.get('ACADEMY_DB', 'data/academy.sqlite3'))
    return db if db.is_absolute() else ROOT / db


def spread_dates():
    """Spread the test registrations over the last 30 days, keeping their order."""
    conn = sqlite3.connect(str(db_path()), timeout=10)
    ids = [r[0] for r in conn.execute("SELECT id FROM members WHERE submission_key LIKE 'seed-%' ORDER BY id")]
    start = datetime.now(timezone.utc) - timedelta(days=30)
    for n, mid in enumerate(ids):
        at = start + timedelta(seconds=30 * 86400 * n / max(len(ids), 1))
        conn.execute('UPDATE members SET created_at = ? WHERE id = ?',
                     (at.isoformat(timespec='milliseconds').replace('+00:00', 'Z'), mid))
    conn.commit()
    conn.close()


def delete():
    conn = sqlite3.connect(str(db_path()), timeout=10)
    seeded = [r[0] for r in conn.execute("SELECT id FROM members WHERE submission_key LIKE 'seed-%'")]
    if not seeded:
        print('No test participants found.')
        return
    marks = ','.join('?' * len(seeded))
    real_children = conn.execute(f"SELECT COUNT(*) FROM members WHERE sponsor_id IN ({marks}) AND submission_key NOT LIKE 'seed-%'",
                                 seeded).fetchone()[0]
    if real_children:
        sys.exit(f'Stopped: {real_children} real participant(s) were invited by test participants. Nothing deleted.')
    conn.execute('PRAGMA foreign_keys = OFF')
    with conn:
        tables = {r[0] for r in conn.execute("SELECT name FROM sqlite_master WHERE type='table'")}
        if 'test_results' in tables:
            conn.execute(f'DELETE FROM test_results WHERE owner_member_id IN ({marks})', seeded)
            conn.execute(f'DELETE FROM test_links WHERE owner_member_id IN ({marks})', seeded)
        conn.execute(f'DELETE FROM issuer_keys WHERE member_id IN ({marks})', seeded)
        conn.execute(f'DELETE FROM audit WHERE member_id IN ({marks})', seeded)
        conn.execute(f"""DELETE FROM invitations WHERE owner_member_id IN ({marks}) OR target_member_id IN ({marks})
                         OR id IN (SELECT invitation_id FROM members WHERE id IN ({marks}))
                         OR (request_key LIKE 'seed-%' AND used_at IS NULL)""", seeded * 3)
        conn.execute(f'DELETE FROM members WHERE id IN ({marks})', seeded)
    left = conn.execute('SELECT COUNT(*) FROM members').fetchone()[0]
    conn.close()
    print(f'Deleted {len(seeded)} test records. Participants left: {left}.')


if __name__ == '__main__':
    delete() if '--delete' in sys.argv else seed()
