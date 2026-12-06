#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/google/play/reviews" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "app_id=com.whatsapp"
