#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/google/maps/reviews" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "data_id=0x89c259a61c75684f:0x79d31adb123348d2"
