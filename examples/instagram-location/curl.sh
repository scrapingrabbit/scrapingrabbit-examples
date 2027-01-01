#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/instagram/location" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "location_id=212988663"
