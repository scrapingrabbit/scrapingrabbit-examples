// Node 18 or newer. Needs SCRAPINGRABBIT_API_KEY in the environment.
const params = new URLSearchParams({"departure_id":"JFK","arrival_id":"LAX","outbound_date":"2027-06-15"});
const res = await fetch(`https://api.scrapingrabbit.com/v1/google/flights?${params}`, {
  headers: { "x-api-key": process.env.SCRAPINGRABBIT_API_KEY },
});
const body = await res.json();

if (!body.success) {
  // A failed call is not charged. body.code is for example RATE_LIMITED or INVALID_API_KEY.
  console.error(body.code, body.message);
  process.exit(1);
}
console.log(JSON.stringify(body.data, null, 2));
