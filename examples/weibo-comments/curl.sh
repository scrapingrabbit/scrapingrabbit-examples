#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/weibo/comments" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "id=5375068964397170"
