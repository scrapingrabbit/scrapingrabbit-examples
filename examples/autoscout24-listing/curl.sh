#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/autoscout24/listing" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "url=https://www.autoscout24.com/offers/porsche-959-gasoline-silver-cat_ma57mo15743-4c9de605-d418-4f9b-9ca2-e30a916d62b6"
