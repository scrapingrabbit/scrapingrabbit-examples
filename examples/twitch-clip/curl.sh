#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/twitch/clip" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "url=https://clips.twitch.tv/WiseOpenCocoaPipeHype-OoAo5bIKBpP69TMP"
