#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/spotify/episodes" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "url=https://open.spotify.com/show/4rOoJ6Egrf8K2IrywzwOMk"
