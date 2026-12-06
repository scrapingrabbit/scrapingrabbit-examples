# Needs the requests package and SCRAPINGRABBIT_API_KEY in the environment.
import json
import os
import sys

import requests

res = requests.get(
    "https://api.scrapingrabbit.com/v1/youtube/comments/replies",
    params={"token":"Eg0SC2RRdzR3OVdnWGNRGAYygwEaUBIaVWd5YUVFNFJLM0xtRTA2RmVKcDRBYUFCQWciAggAKhhVQ3VBWEZrZ3N3MUw3eGFDZm5kNUpKT3cyC2RRdzR3OVdnWGNRQAFICoIBAggBQi9jb21tZW50LXJlcGxpZXMtaXRlbS1VZ3lhRUU0UkszTG1FMDZGZUpwNEFhQUJBZw%3D%3D"},
    headers={"x-api-key": os.environ["SCRAPINGRABBIT_API_KEY"]},
    timeout=60,
)
body = res.json()

if not body.get("success"):
    # A failed call is not charged. body["code"] is for example RATE_LIMITED or INVALID_API_KEY.
    sys.exit(f"{body.get('code')}: {body.get('message')}")
print(json.dumps(body["data"], indent=2))
