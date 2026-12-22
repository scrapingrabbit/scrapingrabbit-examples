// Node 18 or newer. Needs SCRAPINGRABBIT_API_KEY in the environment.
const params = new URLSearchParams({"video_id":"7716662698146073886","comment_id":"7716761056069354254"});
const res = await fetch(`https://api.scrapingrabbit.com/v1/tiktok/comments/replies?${params}`, {
  headers: { "x-api-key": process.env.SCRAPINGRABBIT_API_KEY },
});
const body = await res.json();

if (!body.success) {
  // A failed call is not charged. body.code is for example RATE_LIMITED or INVALID_API_KEY.
  console.error(body.code, body.message);
  process.exit(1);
}
console.log(JSON.stringify(body.data, null, 2));
