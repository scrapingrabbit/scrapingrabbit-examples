#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/search/naver" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "query=삼성전자"
