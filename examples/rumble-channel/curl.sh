#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/rumble/channel" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "url=https://rumble.com/c/BenShapiro"
