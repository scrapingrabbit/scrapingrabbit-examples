#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/youtube/post" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "url=https://www.youtube.com/post/UgkxJp81dF9CtGKfI1syjQ0osOPpLPfJWaoC"
