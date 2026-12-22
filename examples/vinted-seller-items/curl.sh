#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/vinted/seller/items" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "seller=149089468"
