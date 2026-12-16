// The sticker sheet: every other project as a die-cut sticker on a backing
// sheet. Cloud/DevOps work gets big stickers; the 42 KL projects are a cluster.
import fallback from '../data/projects.fallback.json';
import { API_HOST, useProjects } from '../lib/api.js';
import { Arrow } from './Arrow.jsx';

function ProjectSticker({ project, index, size }) {
  const Title = project.repo ? 'a' : 'span';
  return (
    <li className={`proj proj--${size}`} style={{ '--r': `${[-1.2, 0.9, -0.5, 1.4, -1][index % 5]}deg` }}>
      <h3>
        <Title {...(project.repo ? { href: project.repo, target: '_blank', rel: 'noreferrer' } : {})}>
          {project.name}
          {project.repo && <Arrow />}
        </Title>
      </h3>
      <p>{project.summary}</p>
      <p className="proj-meta">
        {project.stack.join(' · ')}
        <br />
        <span>{project.when}</span> · <span>{project.kind}</span> · <span className="proj-status">{project.status}</span>
      </p>
    </li>
  );
}

export function Projects() {
  const { projects, source } = useProjects(fallback);
  const rest = projects.filter((p) => !p.featured);
  const school = rest.filter((p) => p.kind === '42 KL project');
  const cloud = rest.filter((p) => p.kind !== '42 KL project');

  return (
    <section className="station" id="projects" aria-labelledby="projects-title">
      <div className="station-head">
        <h2 className="station-title" id="projects-title">
          More things I built
        </h2>
        <p className="source-tag mono" title="Where this list was loaded from">
          {source === 'api' ? `served live by ${API_HOST}/api/projects` : 'bundled copy · the API is asleep'}
        </p>
      </div>

      <div className="backing">
        <ul className="backing-grid backing-grid--big">
          {cloud.map((p, i) => (
            <ProjectSticker key={p.id} project={p} index={i} size="big" />
          ))}
        </ul>

        <div className="cluster">
          <p className="cluster-badge" aria-hidden="true">
            42 KL
          </p>
          <h3 className="cluster-title">From the 42 KL core: C, Unix and networks</h3>
          <ul className="backing-grid backing-grid--small">
            {school.map((p, i) => (
              <ProjectSticker key={p.id} project={p} index={i + 2} size="small" />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
