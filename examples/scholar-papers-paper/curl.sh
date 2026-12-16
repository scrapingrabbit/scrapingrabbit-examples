#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/scholar/papers/paper" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "id=W2626778328"
