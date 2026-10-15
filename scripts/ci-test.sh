#!/usr/bin/env bash
set -Eeuo pipefail

# Start only the API; the V3 integration scripts call it via HTTP.
npm run start:api > api-ci.log 2>&1 &
api_pid=$!
cleanup() {
  kill "$api_pid" 2>/dev/null || true
  wait "$api_pid" 2>/dev/null || true
}
trap cleanup EXIT

printf 'Waiting for NestJS API at %s ...\n' "${API_URL:-http://127.0.0.1:4000/api/prototype}/health"
ready=0
for i in $(seq 1 90); do
  if ! kill -0 "$api_pid" 2>/dev/null; then
    echo 'API process exited unexpectedly.'
    tail -100 api-ci.log || true
    exit 1
  fi
  if curl -fsS --max-time 2 "${API_URL:-http://127.0.0.1:4000/api/prototype}/health" >/dev/null 2>&1; then
    ready=1
    break
  fi
  sleep 2
done
if [[ "$ready" != 1 ]]; then
  echo 'API did not become healthy within 180 seconds.'
  tail -100 api-ci.log || true
  exit 1
fi

echo 'NestJS API healthy; running Jest, security, functional, and bounded load tests.'
npm test
