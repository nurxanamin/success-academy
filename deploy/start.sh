#!/bin/sh
# Container start: on the very first start the persistent disk is empty — copy the starting content
# (lessons, covers, virtual sponsor knowledge base) from deploy/seed if it is in the image. Then run the site.
set -e
DATA_DIR=$(dirname "${ACADEMY_DB:-/data/academy.sqlite3}")
mkdir -p "$DATA_DIR" "${ACADEMY_MEDIA_DIR:-$DATA_DIR/media}"
if [ ! -f "${ACADEMY_DB:-/data/academy.sqlite3}" ] && [ -f deploy/seed/academy.sqlite3 ]; then
  echo "first start: copying the starting content"
  cp deploy/seed/academy.sqlite3 "${ACADEMY_DB:-/data/academy.sqlite3}"
  [ -d deploy/seed/media ] && cp -R deploy/seed/media/. "${ACADEMY_MEDIA_DIR:-$DATA_DIR/media}/"
fi
exec python3 -I server/app.py
