#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "https://api.scrapingrabbit.com/v1/scrape/extract" \
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY" \
  --data-urlencode "url=https://books.toscrape.com/" \
  --data-urlencode "schema={\"title\":\"title\",\"books\":{\"selector\":\"article.product_pod h3 a\",\"attr\":\"title\",\"multiple\":true}}"
