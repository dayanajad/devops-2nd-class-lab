// The cat sticker. Pressing it "pets the cat": POST /api/pets adds one to a
// counter saved in backend/data/stats.json, shared by every visitor.
import { useEffect, useState } from 'react';
import { api } from '../lib/api.js';
import { CatMark } from './CatEmblem.jsx';

export function PetCat({ apiState }) {
  const [pets, setPets] = useState(null);
  const [offline, setOffline] = useState(false);
  const [purr, setPurr] = useState(0);

  // Re-read the counter whenever the API comes (back) up; go offline when it sleeps.
  useEffect(() => {
    if (apiState === 'down') {
      setOffline(true);
      return;
    }
    if (apiState !== 'up') return;
    api('/api/pets')
      .then((data) => {
        setPets(data.pets);
        setOffline(false);
      })
      .catch(() => setOffline(true));
  }, [apiState]);

  async function pet() {
    setPurr((n) => n + 1);
    try {
      const data = await api('/api/pets', { method: 'POST' });
      setPets(data.pets);
      setOffline(false);
    } catch {
      setOffline(true);
    }
  }

  const caption = offline ? 'purrs offline' : !pets ? 'pet me' : `petted ${pets.toLocaleString()}×`;

  return (
    <button type="button" className="sticker sticker--cat" style={{ '--i': 2, '--r': '-9deg' }} onClick={pet} aria-label={`Pet the cat. ${caption}`}>
      <CatMark className="petcat" />
      <span className="petcat-caption" key={purr} data-purr={purr > 0 || undefined}>
        {caption}
      </span>
    </button>
  );
}
