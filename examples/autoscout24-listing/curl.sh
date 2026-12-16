#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/autoscout24/listing" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "url=https://www.autoscout24.com/offers/bmw-320-3-serie-320d-efficientdynamics-leder-cruise-diesel-grey-cat_ma13mo1641-00e2e3c5-c461-4a3e-afad-1c354b41f44f"
