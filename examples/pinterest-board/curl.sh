#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/pinterest/board" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "url=https://www.pinterest.com/pinterest/trending-fashion-gifts-on-sale/"
