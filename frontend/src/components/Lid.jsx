// The first screen: the laptop lid, covered in stickers. Each sticker is a real
// link or button; --i is the order it was earned, which sets when it lands.
import { profile } from '../content.js';
import { formatUptime } from '../lib/api.js';
import { Arrow } from './Arrow.jsx';
import { CatEmblem } from './CatEmblem.jsx';
import { PetCat } from './PetCat.jsx';

function StatusPill({ status }) {
  const { state, data, latencyMs } = status;
  let text = 'pinging the API…';
  if (state === 'up') {
    const where = data.instance?.onEc2 ? `EC2 ${data.instance.availabilityZone}` : 'running locally';
    text = `api up · ${where} · ${latencyMs} ms`;
  }
  if (state === 'down') text = 'api asleep · the EC2 server is off';
  return (
    <a className="status-pill" href="#this-site" data-state={state}>
      <span className="status-dot" aria-hidden="true" />
      <span className="mono" aria-live="polite">
        {text}
      </span>
      {state === 'up' && <span className="visually-hidden">, up for {formatUptime(data.uptimeSeconds)}</span>}
    </a>
  );
}

export function Lid({ status }) {
  return (
    <header className="lid" id="top">
      <nav className="lid-nav" aria-label="Main">
        <ul>
          <li><a href="#work">Work</a></li>
          <li><a href="#journey">Journey</a></li>
          <li><a href="#this-site">This site</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <div className="lid-grid">
        <div className="sticker sticker--name" style={{ '--i': 9, '--r': '-1.5deg' }}>
          <h1>{profile.name}</h1>
          <p className="name-role">{profile.role}.</p>
          <p className="name-pitch">{profile.pitch}</p>
          <p className="name-avail">{profile.availability}</p>
        </div>

        <a className="sticker sticker--aws" href={profile.credly} target="_blank" rel="noreferrer" style={{ '--i': 5, '--r': '7deg' }}>
          <span className="aws-top">AWS Certified</span>
          <span className="aws-big">SAA</span>
          <span className="aws-sub">Solutions Architect · Associate</span>
        </a>

        <div className="lid-centre">
          <CatEmblem state={status.state} />
          <StatusPill status={status} />
        </div>

        <a className="sticker sticker--first" href="#journey" style={{ '--i': 3, '--r': '-4deg' }}>
          <span className="first-label">first terminal</span>
          <strong>May 2025</strong>
        </a>

        <a className="sticker sticker--42" href="#projects" style={{ '--i': 4, '--r': '5deg' }}>
          42 KL
        </a>

        <a className="sticker sticker--tf" href="#work" style={{ '--i': 7, '--r': '-2.5deg' }}>
          <strong>Highly available WordPress on AWS</strong>
          <span className="tf-meta">Terraform · 74 resources · 2 AZs · failover&#8209;tested</span>
        </a>

        <a className="sticker sticker--work" href="#work" style={{ '--r': '3deg' }}>
          See my work <Arrow kind="right" />
        </a>

        <a className="sticker sticker--arch" href="#this-site" style={{ '--i': 10, '--r': '1.5deg' }}>
          <span className="arch-title">how this site runs</span>
          <span className="arch-row" aria-label="Cloudflare Pages, then React, then a Node API on EC2">
            <span className="arch-box arch-box--cf">Cloudflare</span>
            <Arrow kind="right" className="arch-arrow" />
            <span className="arch-box arch-box--react">React</span>
            <Arrow kind="right" className="arch-arrow" />
            <span className="arch-box">EC2 · Node</span>
          </span>
        </a>

        <a className="sticker sticker--docker" href="#toolbox" style={{ '--i': 8, '--r': '-6deg' }}>
          docker
        </a>
        <a className="sticker sticker--linux" href="#toolbox" style={{ '--i': 6, '--r': '4deg' }}>
          linux
        </a>

        <PetCat apiState={status.state} />

        <a className="sticker sticker--gh" href={profile.github} target="_blank" rel="noreferrer" style={{ '--i': 11, '--r': '-3deg' }}>
          GitHub <Arrow />
        </a>
        <a className="sticker sticker--in" href={profile.linkedin} target="_blank" rel="noreferrer" style={{ '--i': 12, '--r': '3deg' }}>
          LinkedIn <Arrow />
        </a>
      </div>
    </header>
  );
}
