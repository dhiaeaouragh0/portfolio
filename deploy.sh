#!/usr/bin/env bash
# Builds the portfolio and swaps it in without downtime: builds into dist-new,
# swaps it with dist, restarts pm2 "portfolio-site" (port 4016), and puts the
# old build back if the site stops answering.
set -euo pipefail
cd "$(dirname "$0")"

rm -rf dist-new
npx vite build --outDir dist-new --emptyOutDir

rm -rf dist-old
[ -d dist ] && mv dist dist-old
mv dist-new dist

if pm2 describe portfolio-site >/dev/null 2>&1; then
  pm2 restart portfolio-site --update-env >/dev/null
else
  PORT=4016 pm2 start server.mjs --name portfolio-site >/dev/null
  pm2 save >/dev/null
fi

for i in $(seq 1 20); do
  code=$(curl -s -o /dev/null -w '%{http_code}' http://localhost:4016/projects || true)
  [ "$code" = 200 ] && { echo "deployed OK"; exit 0; }
  sleep 1
done

echo "site not answering (last code: $code): rolling back" >&2
if [ -d dist-old ]; then rm -rf dist && mv dist-old dist; fi
pm2 restart portfolio-site --update-env >/dev/null
exit 1
