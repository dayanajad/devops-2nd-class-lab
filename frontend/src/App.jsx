import { CatMark } from './components/CatEmblem.jsx';
import { Contact } from './components/Contact.jsx';
import { Journey } from './components/Journey.jsx';
import { Lid } from './components/Lid.jsx';
import { Projects } from './components/Projects.jsx';
import { ThisSite } from './components/ThisSite.jsx';
import { Work } from './components/Work.jsx';
import { profile } from './content.js';
import { useServerStatus } from './lib/api.js';

export default function App() {
  const status = useServerStatus();

  return (
    <>
      <a className="skip-link" href="#work">
        Skip to my work
      </a>
      <Lid status={status} />
      <main>
        <Work />
        <Projects />
        <Journey />
        <ThisSite status={status} />
        <Contact apiState={status.state} />
      </main>
      <footer className="foot">
        <CatMark className="foot-cat" />
        {profile.onRepeat && (
          <p className="sticker sticker--song" style={{ '--r': '-3deg' }}>
            <svg className="song-note" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 18V5l11-2v13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="6" cy="18" r="3" fill="currentColor" />
              <circle cx="17" cy="16" r="3" fill="currentColor" />
            </svg>
            <span className="song-text">
              <span className="song-label">On repeat</span>
              <strong>{profile.onRepeat.title}</strong>
              <span>{profile.onRepeat.artist}</span>
            </span>
          </p>
        )}
        <p>Made by {profile.name} in Malaysia, with React, Node.js and a lot of reading error messages.</p>
        <p className="foot-motto">Do better today than yesterday.</p>
      </footer>
    </>
  );
}
