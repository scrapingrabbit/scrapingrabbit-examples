#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/airbnb/listing" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "listing_id=1117637038297971773"
