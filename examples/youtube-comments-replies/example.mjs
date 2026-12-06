// Node 18 or newer. Needs SCRAPINGRABBIT_API_KEY in the environment.
const params = new URLSearchParams({"token":"Eg0SC2RRdzR3OVdnWGNRGAYygwEaUBIaVWd5YUVFNFJLM0xtRTA2RmVKcDRBYUFCQWciAggAKhhVQ3VBWEZrZ3N3MUw3eGFDZm5kNUpKT3cyC2RRdzR3OVdnWGNRQAFICoIBAggBQi9jb21tZW50LXJlcGxpZXMtaXRlbS1VZ3lhRUU0UkszTG1FMDZGZUpwNEFhQUJBZw%3D%3D"});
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
