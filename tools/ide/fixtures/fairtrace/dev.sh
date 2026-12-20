#!/bin/sh
set -eu
cd "$(dirname "$0")"
if ! java -version >/dev/null 2>&1 && [ -x /opt/homebrew/opt/openjdk/bin/java ]; then
  export PATH="/opt/homebrew/opt/openjdk/bin:$PATH"
fi
export METADATA_SERVER_DETECTION=none
exec firebase emulators:exec --only auth,firestore --project demo-fireux-fairtrace \
  'node seed.mjs && pnpm --dir ../../../../projects/fairtrace/fairtrace-app dev:nuxt'
