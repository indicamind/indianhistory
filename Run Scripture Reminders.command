#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
if [[ "$(uname -s)" != Darwin ]]; then echo 'Scripture Reminders requires macOS.' >&2; exit 1; fi
if ! command -v node >/dev/null || [[ ! -d node_modules ]]; then
  echo 'Install Node.js and run npm ci in the Indian History repository first.' >&2
  exit 1
fi
umask 077
cache="$HOME/Library/Caches/IndiaHistory/ScriptureReminders"
mkdir -p "$cache"
binary="$cache/ScriptureReminders"
if [[ ! -x "$binary" || scripture-reminders/Reading.swift -nt "$binary" || scripture-reminders/main.swift -nt "$binary" ]]; then
  echo 'Compiling Scripture Reminders…'
  swiftc -swift-version 5 scripture-reminders/{Reading,main}.swift -o "$binary.$$"
  mv "$binary.$$" "$binary"
fi
library=$(node scripture-reminders/library.cjs "$cache")
exec "$binary" "$library" "$@"
