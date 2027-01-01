#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/bilibili/video" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "video=BV17x411w7KC"
