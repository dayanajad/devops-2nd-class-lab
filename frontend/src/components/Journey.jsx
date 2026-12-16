// The dated learning log (newest first) and the honest toolbox.
import { journey, toolbox } from '../content.js';
import { Arrow } from './Arrow.jsx';

export function Journey() {
  return (
    <section className="station" id="journey" aria-labelledby="journey-title">
      <h2 className="station-title" id="journey-title">
        From first terminal to first deploy
      </h2>
      <p className="lead">I don’t have production experience yet. What I can show is how fast I pick things up: the dates are real.</p>

      <ol className="journey">
        {journey.map((step) => (
          <li key={step.title} className="journey-item">
            <span className="journey-n" aria-hidden="true">
              #{step.n}
            </span>
            <time className="journey-when">{step.when}</time>
            <div>
              <h3>{step.title}</h3>
              <p>
                {step.body}{' '}
                {step.link && (
                  <a href={step.link.href} target="_blank" rel="noreferrer">
                    {step.link.label} <Arrow />
                  </a>
                )}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <h2 className="station-title station-title--sub" id="toolbox">
        Toolbox, by how I’ve used it
      </h2>
      <div className="toolbox">
        {toolbox.map((group) => (
          <div key={group.title} className="toolbox-group" data-group={group.key}>
            <h3>{group.title}</h3>
            <ul className="chips">
              {group.items.map((item, i) => (
                <li key={item} style={{ '--r': `${((i * 7) % 5) - 2}deg` }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
