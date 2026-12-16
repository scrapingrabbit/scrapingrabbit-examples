#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/google/ads-transparency/ad" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "advertiser_id=AR16735076323512287233" \
  --data-urlencode "creative_id=CR08484288644310368257"
