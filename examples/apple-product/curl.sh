#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/apple/product" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "product_id=534220544"
