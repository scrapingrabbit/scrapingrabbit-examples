// Node 18 or newer. Needs SCRAPINGRABBIT_API_KEY in the environment.
const params = new URLSearchParams({"url":"https://www.autoscout24.com/offers/bmw-320-3-serie-320d-efficientdynamics-leder-cruise-diesel-grey-cat_ma13mo1641-00e2e3c5-c461-4a3e-afad-1c354b41f44f"});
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
