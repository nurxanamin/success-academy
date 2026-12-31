#!/bin/sh
# Local copy of the live site on this Mac (in case something happens to the server).
# Run from the project folder:  sh tools/pull_backup.sh
# What it keeps in ~/Downloads/TTS/Academy-backup:
#   db/academy-<date>.sqlite3   a consistent copy of the live database (the last 30 are kept)
#   media/                      every uploaded video, picture and file (mirror, only new files are downloaded)
#   code/code-<date>.tar.gz     the code exactly as it runs on the server (the last 10 are kept)
#   config/config.env           the server settings (passwords and keys: keep this folder private)
# The project code itself is also in git (this folder) and on GitHub.
set -eu
cd "$(dirname "$0")/.."
KEY=.deploy-key/id_ed25519
SSH="ssh -i $KEY -o BatchMode=yes -o UserKnownHostsFile=.deploy-key/known_hosts"
HOST=root@$(cat .deploy-key/host)      # server address lives in the private .deploy-key folder
DEST="$HOME/Downloads/TTS/Academy-backup"
TS=$(date +%Y-%m-%d-%H%M)
mkdir -p "$DEST/db" "$DEST/media" "$DEST/code" "$DEST/config"
chmod 700 "$DEST" "$DEST/config"

# 1. database: an online backup on the server (safe while the site works), then download it
$SSH "$HOST" "cd /opt/academy && sudo -u academy python3 -I -c \"import sqlite3;s=sqlite3.connect('data/academy.sqlite3');d=sqlite3.connect('/tmp/academy-pull.sqlite3');s.backup(d);d.close()\""
scp -q -i $KEY -o BatchMode=yes -o UserKnownHostsFile=.deploy-key/known_hosts "$HOST:/tmp/academy-pull.sqlite3" "$DEST/db/academy-$TS.sqlite3"
$SSH "$HOST" "rm -f /tmp/academy-pull.sqlite3"
python3 -I -c "import sqlite3,sys;c=sqlite3.connect('file:'+sys.argv[1]+'?mode=ro&immutable=1',uri=True);r=c.execute('pragma integrity_check').fetchone()[0];print('db', r, c.execute('select count(*) from members').fetchone()[0], 'members');sys.exit(r!='ok')" "$DEST/db/academy-$TS.sqlite3"
ls -1t "$DEST"/db/academy-*.sqlite3 | tail -n +31 | while read -r f; do rm -f "$f"; done

# 2. media: mirror (new and changed files only; files removed on the server stay here)
rsync -a --partial --exclude '.up-*' -e "$SSH" "$HOST:/opt/academy/data/media/" "$DEST/media/" || [ $? -eq 24 ]   # 24: a file was removed on the server during the copy - fine
echo "media $(du -sh "$DEST/media" | cut -f1)"

# 3. the running code and the settings
$SSH "$HOST" "tar -C /opt/academy --exclude=data --exclude=__pycache__ -czf - ." > "$DEST/code/code-$TS.tar.gz"
ls -1t "$DEST"/code/code-*.tar.gz | tail -n +11 | while read -r f; do rm -f "$f"; done
scp -q -i $KEY -o BatchMode=yes -o UserKnownHostsFile=.deploy-key/known_hosts "$HOST:/opt/academy/config.env" "$DEST/config/config.env" 2>/dev/null || true
chmod 600 "$DEST/config/config.env" 2>/dev/null || true
date "+%Y-%m-%d %H:%M ok" >> "$DEST/pull.log"
echo "done: $DEST"
