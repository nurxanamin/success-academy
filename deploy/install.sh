#!/bin/sh
# One-time setup of a fresh Ubuntu 24.04 server for the Academy. Run as root from the unpacked release:
#   tar xzf academy-release-*.tar.gz && cd academy && sudo sh deploy/install.sh YOUR-DOMAIN.com
# What it does: firewall, automatic security updates, Caddy (HTTPS), a service user, the app in
# /opt/academy, the systemd service, daily backups. It does not overwrite an existing config.env or data.
set -e
DOMAIN="$1"
[ -n "$DOMAIN" ] || { echo "usage: sudo sh deploy/install.sh YOUR-DOMAIN.com"; exit 1; }
[ "$(id -u)" = 0 ] || { echo "run as root (sudo)"; exit 1; }
SRC=$(cd "$(dirname "$0")/.." && pwd)

echo "== packages"
apt-get update -y
apt-get install -y python3 ufw unattended-upgrades debian-keyring debian-archive-keyring apt-transport-https curl gnupg
python3 -c 'import sys; assert sys.version_info >= (3, 9), "Python 3.9+ needed"'
if ! command -v caddy >/dev/null; then
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' > /etc/apt/sources.list.d/caddy-stable.list
  apt-get update -y && apt-get install -y caddy
fi
dpkg-reconfigure -f noninteractive unattended-upgrades

echo "== firewall (SSH, HTTP, HTTPS only)"
ufw allow OpenSSH && ufw allow 80/tcp && ufw allow 443/tcp && ufw --force enable

echo "== app in /opt/academy"
id academy >/dev/null 2>&1 || useradd --system --home /opt/academy --shell /usr/sbin/nologin academy
mkdir -p /opt/academy
for item in server public tools reference deploy run.sh config.example.env README.md; do
  [ -e "$SRC/$item" ] && rm -rf "/opt/academy/$item" && cp -a "$SRC/$item" /opt/academy/
done
if [ ! -d /opt/academy/data ]; then cp -a "$SRC/data" /opt/academy/data; else echo "   data/ exists - kept as is"; fi
if [ ! -f /opt/academy/config.env ]; then
  sed "s#https://YOUR-DOMAIN.com#https://$DOMAIN#" "$SRC/deploy/config.production.env" > /opt/academy/config.env
  PW=$(python3 -c 'import secrets; print(secrets.token_urlsafe(18))')
  LG="admin-$(python3 -c 'import secrets; print(secrets.token_hex(3))')"
  sed -i "s#CHANGE-ME-admin-login#$LG#; s#CHANGE-ME-long-password#$PW#" /opt/academy/config.env
  echo "   ADMIN LOGIN: $LG   ADMIN PASSWORD: $PW   (write them down; also in /opt/academy/config.env)"
else
  echo "   config.env exists - kept as is"
fi
chown -R academy:academy /opt/academy
chmod 600 /opt/academy/config.env

echo "== service"
cp /opt/academy/deploy/academy.service /etc/systemd/system/academy.service
systemctl daemon-reload && systemctl enable academy && systemctl restart academy

echo "== HTTPS (Caddy)"
sed "s#YOUR-DOMAIN.com#$DOMAIN#g" /opt/academy/deploy/Caddyfile > /etc/caddy/Caddyfile
systemctl reload caddy || systemctl restart caddy

echo "== daily backup 03:30"
cp /opt/academy/deploy/backup.sh /usr/local/bin/academy-backup && chmod 755 /usr/local/bin/academy-backup
echo '30 3 * * * root /usr/local/bin/academy-backup >> /var/log/academy-backup.log 2>&1' > /etc/cron.d/academy-backup

sleep 2
systemctl --no-pager --lines=5 status academy || true
echo "== done. Open https://$DOMAIN/academy and https://$DOMAIN/admin"
