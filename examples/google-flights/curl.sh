#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/google/flights" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "departure_id=JFK" \
  --data-urlencode "arrival_id=LAX" \
  --data-urlencode "outbound_date=2027-06-15"
