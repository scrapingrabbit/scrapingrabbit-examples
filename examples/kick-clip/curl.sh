#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/kick/clip" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "clip=clip_01HENP2EGF195T4FFNH472YEEK"
