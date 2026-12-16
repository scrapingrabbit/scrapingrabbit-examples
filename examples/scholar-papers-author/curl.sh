#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/scholar/papers/author" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "id=A5103024730"
