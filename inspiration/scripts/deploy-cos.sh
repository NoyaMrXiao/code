#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
UPLOADER="${HOME}/.config/cos/upload_dir.py"
PREFIX="${1:-inspiration}"

if [[ ! -f "${HOME}/.config/cos/env" ]]; then
  echo "Missing ~/.config/cos/env — create it with COS credentials first." >&2
  exit 1
fi

if [[ ! -f "$UPLOADER" ]]; then
  echo "Missing $UPLOADER" >&2
  exit 1
fi

cd "$ROOT"
npm run build
python3 "$UPLOADER" "$ROOT/dist" "$PREFIX"
