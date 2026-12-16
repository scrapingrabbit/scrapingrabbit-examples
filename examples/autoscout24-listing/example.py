# Needs the requests package and SCRAPINGRABBIT_API_KEY in the environment.
import json
import os
import sys

import requests

res = requests.get(
    "https://api.scrapingrabbit.com/v1/autoscout24/listing",
    params={"url":"https://www.autoscout24.com/offers/bmw-320-3-serie-320d-efficientdynamics-leder-cruise-diesel-grey-cat_ma13mo1641-00e2e3c5-c461-4a3e-afad-1c354b41f44f"},
    headers={"x-api-key": os.environ["SCRAPINGRABBIT_API_KEY"]},
    timeout=60,
)
body = res.json()

if not body.get("success"):
    # A failed call is not charged. body["code"] is for example RATE_LIMITED or INVALID_API_KEY.
    sys.exit(f"{body.get('code')}: {body.get('message')}")
print(json.dumps(body["data"], indent=2))
