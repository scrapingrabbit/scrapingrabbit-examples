# Needs the requests package and SCRAPINGRABBIT_API_KEY in the environment.
import json
import os
import sys

import requests

res = requests.get(
    "https://api.scrapingrabbit.com/v1/snapchat/spotlight/comments",
    params={"url":"https://www.snapchat.com/@djkhaled305/spotlight/W7_EDlXWTBiXAEEniNoMPwAAYY3d6dXhramllAaI_6wdgAaI_aMP2AAAAAA"},
    headers={"x-api-key": os.environ["SCRAPINGRABBIT_API_KEY"]},
    timeout=60,
)
body = res.json()

if not body.get("success"):
    # A failed call is not charged. body["code"] is for example RATE_LIMITED or INVALID_API_KEY.
    sys.exit(f"{body.get('code')}: {body.get('message')}")
print(json.dumps(body["data"], indent=2))
