#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/google/hotels" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "query=Paris" \
  --data-urlencode "check_in_date=2027-06-15" \
  --data-urlencode "check_out_date=2027-06-22"
