npm test
npm run dev
# In another terminal:
curl -s localhost:3000/health | jq .
curl -s -X POST localhost:3000/echo -H 'content-type: application/json' -d '{"msg":"hi"}' | jq .