#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/pinterest/boards" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "username=pinterest"
