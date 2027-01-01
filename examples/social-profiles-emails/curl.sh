#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/social-profiles/emails" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "platform=instagram" \
  --data-urlencode "handle=mozilla"
