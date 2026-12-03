// Run: node scripts/generate.mjs [path-to-openapi.json]
// Rebuilds examples/ and the endpoint table in README.md from the live OpenAPI file, so the examples
// cannot drift from the API. With no argument it downloads https://scrapingrabbit.com/openapi.json.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SPEC_URL = "https://scrapingrabbit.com/openapi.json";

const spec = process.argv[2]
  ? JSON.parse(await readFile(process.argv[2], "utf8"))
  : await (await fetch(SPEC_URL)).json();
const base = spec.servers[0].url;

/** "/youtube/channel/banner" becomes "youtube-channel-banner". */
const slugOf = (path) => path.replace(/^\//, "").replace(/\//g, "-");

/** Required parameters get their documented example. Optional ones are left out. */
function requiredParams(operation) {
  return (operation.parameters ?? [])
    .filter((p) => p.required)
    .map((p) => {
      const value = p.example ?? p.schema?.example;
      if (value === undefined) throw new Error(`no example value for required parameter ${p.name}`);
      return [p.name, String(value)];
    });
}

const urlFor = (path, params) => {
  const query = new URLSearchParams(params).toString();
  return `${base}${path}${query ? `?${query}` : ""}`;
};

function curlExample(path, params) {
  const flags = params.map(([k, v]) => `--data-urlencode ${JSON.stringify(`${k}=${v}`)}`).join(" \\\n  ");
  return `#!/bin/sh
# Needs SCRAPINGRABBIT_API_KEY in the environment.
curl -sG "${base}${path}" \\
  -H "x-api-key: $SCRAPINGRABBIT_API_KEY"${flags ? ` \\\n  ${flags}` : ""}
`;
}

function nodeExample(path, params) {
  return `// Node 18 or newer. Needs SCRAPINGRABBIT_API_KEY in the environment.
const params = new URLSearchParams(${JSON.stringify(Object.fromEntries(params))});
const res = await fetch(\`${base}${path}?\${params}\`, {
  headers: { "x-api-key": process.env.SCRAPINGRABBIT_API_KEY },
});
const body = await res.json();

if (!body.success) {
  // A failed call is not charged. body.code is for example RATE_LIMITED or INVALID_API_KEY.
  console.error(body.code, body.message);
  process.exit(1);
}
console.log(JSON.stringify(body.data, null, 2));
`;
}

function pythonExample(path, params) {
  return `# Needs the requests package and SCRAPINGRABBIT_API_KEY in the environment.
import json
import os
import sys

import requests

res = requests.get(
    "${base}${path}",
    params=${JSON.stringify(Object.fromEntries(params))},
    headers={"x-api-key": os.environ["SCRAPINGRABBIT_API_KEY"]},
    timeout=60,
)
body = res.json()

if not body.get("success"):
    # A failed call is not charged. body["code"] is for example RATE_LIMITED or INVALID_API_KEY.
    sys.exit(f"{body.get('code')}: {body.get('message')}")
print(json.dumps(body["data"], indent=2))
`;
}

const endpoints = Object.entries(spec.paths)
  .map(([path, item]) => ({ path, operation: item.get }))
  .filter((e) => e.operation)
  .sort((a, b) => a.path.localeCompare(b.path));

await rm(join(root, "examples"), { recursive: true, force: true });
const rows = [];
for (const { path, operation } of endpoints) {
  const params = requiredParams(operation);
  const slug = slugOf(path);
  const dir = join(root, "examples", slug);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, "curl.sh"), curlExample(path, params), { mode: 0o755 });
  await writeFile(join(dir, "example.mjs"), nodeExample(path, params));
  await writeFile(join(dir, "example.py"), pythonExample(path, params));
  const credits = operation["x-credits"];
  const sample = params.map(([k, v]) => `\`${k}=${v}\``).join(", ") || "none";
  rows.push(`| [\`${path}\`](examples/${slug}) | ${operation.summary} | ${credits === 0 ? "free" : credits} | ${sample} |`);
}

const readmePath = join(root, "README.md");
const readme = await readFile(readmePath, "utf8");
const table = `<!-- endpoints:start -->\n| Endpoint | What it does | Credits | Sample input |\n| --- | --- | --- | --- |\n${rows.join("\n")}\n<!-- endpoints:end -->`;
await writeFile(readmePath, readme.replace(/<!-- endpoints:start -->[\s\S]*<!-- endpoints:end -->/, table));
console.log(`wrote ${endpoints.length} examples`);
