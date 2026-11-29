"""Vercel entry point — DEMO ONLY.

Vercel runs this file as a Python function: every request of the site (cabinet, admin panel, API) is routed
here by vercel.json and handled by the same code as the normal server (server/app.py).

Vercel has no persistent disk: the database lives in /tmp and is lost whenever Vercel restarts the function
(and every running copy has its own). Registrations, passwords and progress are therefore NOT kept, and
uploads are limited to a few megabytes. Every cabinet page shows a "DEMO · data is not saved" bar.
For real use run the site on a server with a disk (deploy/DEPLOY.md, Dockerfile / render.yaml).

Vercel → Project → Settings → Environment Variables:
  ACADEMY_ADMIN_LOGIN, ACADEMY_ADMIN_PASSWORD   (required to sign in to /admin)
"""
import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'server'))

_host = os.environ.get('VERCEL_PROJECT_PRODUCTION_URL') or os.environ.get('VERCEL_URL') or 'localhost'
os.environ.setdefault('ACADEMY_PUBLIC_URL', 'https://' + _host)
os.environ.setdefault('ACADEMY_DB', '/tmp/academy/academy.sqlite3')
os.environ.setdefault('ACADEMY_MEDIA_DIR', '/tmp/academy/media')
os.environ.setdefault('ACADEMY_TRUST_PROXY', '1')
os.environ.setdefault('ACADEMY_TEST_MODE', '0')
os.environ.setdefault('ACADEMY_DEMO', '1')
os.environ.setdefault('ACADEMY_MAX_VIDEO_MB', '4')        # Vercel accepts only small request bodies
os.environ.setdefault('ACADEMY_MAX_MATERIAL_MB', '4')
os.environ.setdefault('ACADEMY_MAX_COVER_MB', '4')

import app  # noqa: E402

handler = app.make_handler(app.Config(os.environ))   # Vercel's Python runtime serves this BaseHTTPRequestHandler class
