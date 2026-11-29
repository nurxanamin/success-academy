#!/bin/sh
# Daily backup of the Academy: database (consistent copy while running) + uploaded media.
# Keeps the last 14 days in /var/backups/academy. Install (as root):
#   cp deploy/backup.sh /usr/local/bin/academy-backup && chmod 755 /usr/local/bin/academy-backup
#   echo '30 3 * * * root /usr/local/bin/academy-backup' > /etc/cron.d/academy-backup
# Copy /var/backups/academy to another place too (another server / cloud storage) - see DEPLOY.md.
set -e
APP=/opt/academy
DEST=/var/backups/academy
STAMP=$(date +%Y-%m-%d)
mkdir -p "$DEST/$STAMP"
python3 -I -c "
import sqlite3, sys
src = sqlite3.connect('$APP/data/academy.sqlite3'); dst = sqlite3.connect('$DEST/$STAMP/academy.sqlite3')
src.backup(dst); dst.close(); src.close()
"
# unfinished uploads (.part-*) are skipped; a file changing while it is read does not stop the backup (tar exit 1)
tar -C "$APP/data" --exclude='.part-*' -czf "$DEST/$STAMP/media.tar.gz" media || [ $? -eq 1 ]
cp "$APP/config.env" "$DEST/$STAMP/config.env"
chmod -R go-rwx "$DEST"
find "$DEST" -mindepth 1 -maxdepth 1 -type d -mtime +14 -exec rm -rf {} +
echo "backup ok: $DEST/$STAMP"
