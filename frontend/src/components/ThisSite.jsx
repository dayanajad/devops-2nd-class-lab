// "How this site runs": the two-tier architecture of the portfolio itself,
// with a live readout from GET /api/status.
import { useState } from 'react';
import { API_HOST, API_URL, formatUptime } from '../lib/api.js';

function Readout({ status }) {
  const [raw, setRaw] = useState(false);
  const { state, data, latencyMs, checkedAt, recheck } = status;
  const instance = data?.instance;

  const rows =
    state === 'up'
      ? [
          ['status', 'up'],
          ['host', instance?.onEc2 ? `EC2 ${instance.instanceType}` : 'not on EC2 (local dev)'],
          ['region', instance?.onEc2 ? instance.region : '—'],
          ['zone', instance?.onEc2 ? instance.availabilityZone : '—'],
          ['uptime', formatUptime(data.uptimeSeconds)],
          ['runtime', `Node.js ${data.runtime?.node ?? ''}`],
          ['round trip', `${latencyMs} ms from your browser`],
        ]
      : state === 'down'
        ? [
            ['status', 'asleep'],
            ['host', API_HOST],
          ]
        : [['status', 'checking…']];

  return (
    <div className="readout" data-state={state}>
      <div className="readout-head">
        <span className="status-dot" aria-hidden="true" />
        <span className="mono">GET {API_HOST}/api/status</span>
      </div>
      <dl className="readout-rows mono" aria-live="polite">
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd data-up={k === 'status' && v === 'up' ? '' : undefined}>{v}</dd>
          </div>
        ))}
      </dl>
      {state === 'down' && (
        <p className="readout-note">
          The API is asleep. It runs on an EC2 instance for my DevOps class, and I switch it off when nobody’s grading, to save money. The rest of the page still works, and{' '}
          <a href="https://github.com/dayanajad/devops-2nd-class-lab" target="_blank" rel="noreferrer">
            the code is on GitHub
          </a>
          .
        </p>
      )}
      <div className="readout-actions">
        <button type="button" className="text-button" onClick={recheck}>
          Ping again
        </button>
        {state === 'up' && (
          <button type="button" className="text-button" onClick={() => setRaw((r) => !r)} aria-expanded={raw}>
            {raw ? 'Hide raw JSON' : 'Show raw JSON'}
          </button>
        )}
        {checkedAt && <span className="mono readout-time">checked {checkedAt.toLocaleTimeString()}</span>}
      </div>
      {raw && state === 'up' && <pre className="raw mono">{JSON.stringify(data, null, 2)}</pre>}
    </div>
  );
}

const hops = [
  { name: 'Your browser', detail: 'loads the page once' },
  { name: 'Cloudflare Pages', detail: 'dayana-lab.click · the React build, as static files on Cloudflare’s network' },
  { name: 'HTTPS fetch', detail: `${API_HOST} · only this site’s origin is allowed (CORS)`, link: true },
  { name: 'EC2', detail: 'Node.js + Express, answering on its own subdomain' },
  { name: 'JSON files', detail: 'contact messages and the cat counter. No database, on purpose' },
];

export function ThisSite({ status }) {
  return (
    <section className="station" id="this-site" aria-labelledby="site-title">
      <h2 className="station-title" id="site-title">
        How this site runs
      </h2>
      <p className="lead">
        This portfolio is my DevOps class project too: a static frontend and a separate backend, deployed to different places and connected over HTTPS. The panel on the right is the real API answering right now.
      </p>
      <div className="site-cols">
        <ol className="hops">
          {hops.map((hop) => (
            <li key={hop.name} data-link={hop.link || undefined}>
              <strong>{hop.name}</strong>
              <span>{hop.detail}</span>
            </li>
          ))}
        </ol>
        <Readout status={status} />
      </div>
      <p className="source-note">
        Endpoints: <code>/api/health</code>, <code>/api/status</code>, <code>/api/projects</code>, <code>/api/contact</code>, <code>/api/pets</code>. Try{' '}
        <a href={`${API_URL}/api/health`} target="_blank" rel="noreferrer">
          /api/health
        </a>
        .
      </p>
    </section>
  );
}
