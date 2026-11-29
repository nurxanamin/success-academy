# Success Academy — container for hosting platforms with a persistent disk (Render, Railway, Fly.io).
# Python standard library only: nothing to install. Data (database + uploaded media) lives on the disk at /data.
FROM python:3.12-slim
WORKDIR /app
COPY . /app
ENV ACADEMY_HOST=0.0.0.0 \
    ACADEMY_DB=/data/academy.sqlite3 \
    ACADEMY_MEDIA_DIR=/data/media \
    ACADEMY_TRUST_PROXY=1 \
    ACADEMY_SECURE_COOKIE=1 \
    ACADEMY_TEST_MODE=0 \
    PYTHONUNBUFFERED=1
EXPOSE 8080
CMD ["sh", "deploy/start.sh"]
