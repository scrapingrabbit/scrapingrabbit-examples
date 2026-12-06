#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/youtube/comments/replies" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "token=Eg0SC2RRdzR3OVdnWGNRGAYygwEaUBIaVWd5YUVFNFJLM0xtRTA2RmVKcDRBYUFCQWciAggAKhhVQ3VBWEZrZ3N3MUw3eGFDZm5kNUpKT3cyC2RRdzR3OVdnWGNRQAFICoIBAggBQi9jb21tZW50LXJlcGxpZXMtaXRlbS1VZ3lhRUU0UkszTG1FMDZGZUpwNEFhQUJBZw%3D%3D"
