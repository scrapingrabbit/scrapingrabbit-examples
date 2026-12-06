// Which parameters an example sends, and how long the Python example waits. Tested in params.test.mjs.

const exampleOf = (param) => param?.example ?? param?.schema?.example;

/**
 * Required parameters with their documented example. When the operation has an `x-one-of` group (none of its names is
 * required, but the API needs one of them), the first name in the group that has an example is added too. Optional
 * parameters are otherwise left out. Throws when a value is missing, so a broken example is never written.
 */
export function exampleParams(operation) {
  const parameters = operation.parameters ?? [];
  const params = parameters
    .filter((p) => p.required)
    .map((p) => {
      const value = exampleOf(p);
      if (value === undefined) throw new Error(`${operation.operationId}: no example value for required parameter ${p.name}`);
      return [p.name, String(value)];
    });
  const group = operation["x-one-of"];
  if (group) {
    const name = group.names.find((n) => exampleOf(parameters.find((p) => p.name === n)) !== undefined);
    if (name === undefined) throw new Error(`${operation.operationId}: x-one-of (${group.names.join(", ")}) has no example on any name`);
    params.push([name, String(exampleOf(parameters.find((p) => p.name === name)))]);
  }
  return params;
}

/** Seconds the Python example waits: past the gateway's own time limit, so the API's 504 (not charged) arrives first. */
export function requestTimeoutSeconds(operation) {
  return Math.max(60, (operation["x-timeout-seconds"] ?? 30) + 20);
}
