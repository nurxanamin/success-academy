#!/bin/sh
# Start the TTS Academy server. Usage: ./run.sh
set -e
cd "$(dirname "$0")"
if [ -f config.env ]; then set -a; . ./config.env; set +a; fi
[ -f public/academy.html ] || python3 -I tools/build_frontend.py
exec python3 -I server/app.py
