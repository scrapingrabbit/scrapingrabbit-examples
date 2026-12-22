// Node 18 or newer. Needs SCRAPINGRABBIT_API_KEY in the environment.
const params = new URLSearchParams({"token":"Eg0SCzBlM0dQZWExVHlnGAYygwEaUBIaVWd6SDh2bGlRU0pLSFFNR1pqeDRBYUFCQWciAggAKhhVQ1g2T1EzRGtjc2JZTkU2SDh1UVF1VkEyCzBlM0dQZWExVHlnQABICoIBAggBQi9jb21tZW50LXJlcGxpZXMtaXRlbS1VZ3pIOHZsaVFTSktIUU1HWmp4NEFhQUJBZw%3D%3D"});
const res = await fetch(`https://api.scrapingrabbit.com/v1/youtube/comments/replies?${params}`, {
  headers: { "x-api-key": process.env.SCRAPINGRABBIT_API_KEY },
});
const body = await res.json();

if (!body.success) {
  // A failed call is not charged. body.code is for example RATE_LIMITED or INVALID_API_KEY.
  console.error(body.code, body.message);
  process.exit(1);
}
console.log(JSON.stringify(body.data, null, 2));
