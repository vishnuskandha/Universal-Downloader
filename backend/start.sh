#!/bin/sh
# Keep yt-dlp current: sites change often and old extractors break.
# If the upgrade fails (no network, PyPI down), the version pinned at build time is used.
if [ "${YTDLP_AUTO_UPDATE:-1}" = "1" ]; then
  timeout 60 pip install --no-cache-dir --quiet --upgrade yt-dlp || echo "[start] yt-dlp upgrade skipped; using installed version"
fi
exec uvicorn main:app --host 0.0.0.0 --port "${PORT:-8000}"
