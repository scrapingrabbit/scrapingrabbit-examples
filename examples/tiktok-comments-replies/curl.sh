#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/tiktok/comments/replies" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "video_id=7716662698146073886" \
  --data-urlencode "comment_id=7716761056069354254"
