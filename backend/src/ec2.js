// Reads facts about the EC2 instance this API runs on, from the Instance
// Metadata Service (IMDS) at 169.254.169.254. Uses IMDSv2: first ask for a
// short-lived token with PUT, then send that token with every GET. Off EC2
// (your laptop) the requests time out quickly and we report "local".
const IMDS = 'http://169.254.169.254/latest';
const TIMEOUT_MS = 400;

async function imds(pathname, token) {
  const res = await fetch(`${IMDS}${pathname}`, {
    headers: { 'X-aws-ec2-metadata-token': token },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`IMDS ${pathname} returned ${res.status}`);
  return res.text();
}

let cached;

export async function getInstanceInfo({ enabled = true } = {}) {
  if (!enabled) return { onEc2: false };
  // Instance facts don't change while it runs, so look them up only once.
  cached ??= (async () => {
    try {
      const tokenRes = await fetch(`${IMDS}/api/token`, {
        method: 'PUT',
        headers: { 'X-aws-ec2-metadata-token-ttl-seconds': '300' },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (!tokenRes.ok) throw new Error(`IMDS token returned ${tokenRes.status}`);
      const token = await tokenRes.text();
      const [region, availabilityZone, instanceType] = await Promise.all([
        imds('/meta-data/placement/region', token),
        imds('/meta-data/placement/availability-zone', token),
        imds('/meta-data/instance-type', token),
      ]);
      return { onEc2: true, region, availabilityZone, instanceType };
    } catch {
      return null;
    }
  })();
  const info = await cached;
  if (!info) cached = undefined; // try again next time instead of caching a failure
  return info ?? { onEc2: false };
}
