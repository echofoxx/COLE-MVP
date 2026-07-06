#!/usr/bin/env bash
set -euo pipefail
PORT="${PORT:-8020}"
echo "Starting COLE MVP on http://localhost:${PORT}"
python3 -m http.server "${PORT}"
