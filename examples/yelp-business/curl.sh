#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/yelp/business" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "url=https://www.yelp.com/biz/joes-pizza-new-york-148"
