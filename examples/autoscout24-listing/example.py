# Needs the requests package and SCRAPINGRABBIT_API_KEY in the environment.
import json
import os
import sys

import requests

res = requests.get(
    "https://api.scrapingrabbit.com/v1/autoscout24/listing",
    params={"url":"https://www.autoscout24.com/offers/porsche-959-gasoline-silver-cat_ma57mo15743-4c9de605-d418-4f9b-9ca2-e30a916d62b6"},
    headers={"x-api-key": os.environ["SCRAPINGRABBIT_API_KEY"]},
    timeout=60,
)
body = res.json()

if not body.get("success"):
    # A failed call is not charged. body["code"] is for example RATE_LIMITED or INVALID_API_KEY.
    sys.exit(f"{body.get('code')}: {body.get('message')}")
print(json.dumps(body["data"], indent=2))
