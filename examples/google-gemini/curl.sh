#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/google/gemini" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "prompt=What is the tallest mountain in Africa?"
