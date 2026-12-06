#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/google/patents/details" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "patent_id=US10000000B2"
