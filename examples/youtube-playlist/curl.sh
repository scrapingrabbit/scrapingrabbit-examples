#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/youtube/playlist" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "playlist_id=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI"
