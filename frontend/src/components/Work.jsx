// The featured case study: the HA WordPress project, with its architecture
// drawn as stickers and the failover tests as real log lines.
import { featured } from '../content.js';
import { Arrow } from './Arrow.jsx';

function Label({ parts }) {
  return (
    <p className="label-line">
      {parts.map((part) => (
        <span key={part}>{part}</span>
      ))}
    </p>
  );
}

function Node({ children, tone, sub }) {
  return (
    <div className={`node${tone ? ` node--${tone}` : ''}`}>
      <strong>{children}</strong>
      {sub && <span>{sub}</span>}
    </div>
  );
}

function Architecture() {
  return (
    <figure className="arch-diagram" aria-labelledby="arch-caption">
      <div className="arch-stack">
        <Node sub="HTTPS 443">Visitors</Node>
        <Node tone="edge" sub="TLS · adds a secret origin header">CloudFront</Node>
        <div className="vpc">
          <span className="vpc-label mono">VPC 10.0.0.0/16 · ap-southeast-1</span>
          <div className="az-cols">
            <span className="az-label mono">AZ a</span>
            <span className="az-label mono">AZ b</span>
          </div>
          <Node tone="public" sub="public subnets · 403 without the header">Application Load Balancer</Node>
          <div className="az-cols">
            <Node tone="app" sub="private subnet">EC2 · WordPress</Node>
            <Node tone="app" sub="private subnet">EC2 · WordPress</Node>
          </div>
          <span className="asg-label mono">Auto Scaling group · 2 to 4 servers</span>
          <div className="az-cols">
            <Node tone="db" sub="no internet route">RDS primary</Node>
            <Node tone="db" sub="sync replica">RDS standby</Node>
          </div>
        </div>
        <div className="arch-side">
          <Node tone="side" sub="DB password, WP keys">Secrets Manager</Node>
          <Node tone="side" sub="scale out above 80% CPU">CloudWatch</Node>
        </div>
      </div>
      <figcaption id="arch-caption">The traffic path, top to bottom. Every tier is in both Availability Zones.</figcaption>
    </figure>
  );
}

function Evidence({ test }) {
  return (
    <div className="evidence">
      <h4>{test.title}</h4>
      <p>{test.note}</p>
      <table className="log mono">
        <tbody>
          {test.rows.map((row) => (
            <tr key={row.join()}>
              {row.map((cell, i) => (
                <td key={i} data-ok={cell === 'healthy' || cell.includes('completed') || undefined}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Work() {
  return (
    <section className="station" id="work" aria-labelledby="work-title">
      <h2 className="station-title" id="work-title">
        {featured.name}
      </h2>
      <Label parts={featured.label} />

      <div className="work-intro">
        <p className="lead">{featured.lead}</p>
        <dl className="numbers">
          {featured.numbers.map((n) => (
            <div key={n.label}>
              <dt>{n.label}</dt>
              <dd>{n.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Architecture />

      <div className="work-cols">
        <div>
          <h3>Decisions I made</h3>
          <ul className="plain-list">
            {featured.decisions.map((d) => (
              <li key={d.title}>
                <strong>{d.title}.</strong> {d.body}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>What broke on the first deploy</h3>
          <ul className="plain-list">
            {featured.broke.map((d) => (
              <li key={d.title}>
                <strong>{d.title}.</strong> {d.body}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <h3>Then I broke it on purpose</h3>
      <div className="evidence-row">
        <Evidence test={featured.tests.web} />
        <Evidence test={featured.tests.db} />
      </div>
      <p className="source-note">
        Copied from my AWS console on 16 December 2026.{' '}
        <a href={featured.screenshots} target="_blank" rel="noreferrer">
          See the screenshots on GitHub <Arrow />
        </a>
        .
      </p>

      <div className="work-foot">
        <div>
          <h3>What I would add next</h3>
          <ul className="next-list">
            {featured.next.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <a className="sticker sticker--button" href={featured.repo} target="_blank" rel="noreferrer">
          Read the Terraform on GitHub <Arrow />
        </a>
      </div>
    </section>
  );
}
