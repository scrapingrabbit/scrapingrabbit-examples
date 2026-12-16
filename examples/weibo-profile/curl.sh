#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/weibo/profile" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "uid=2803301701"
