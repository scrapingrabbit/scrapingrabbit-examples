// Node 18 or newer. Needs SCRAPINGRABBIT_API_KEY in the environment.
const params = new URLSearchParams({"url":"https://www.autoscout24.com/offers/porsche-959-gasoline-silver-cat_ma57mo15743-4c9de605-d418-4f9b-9ca2-e30a916d62b6"});
const res = await fetch(`https://api.scrapingrabbit.com/v1/autoscout24/listing?${params}`, {
  headers: { "x-api-key": process.env.SCRAPINGRABBIT_API_KEY },
});
const body = await res.json();

if (!body.success) {
  // A failed call is not charged. body.code is for example RATE_LIMITED or INVALID_API_KEY.
  console.error(body.code, body.message);
  process.exit(1);
}
console.log(JSON.stringify(body.data, null, 2));
