// Contact form: POST /api/contact saves the message on the server.
// When the API is asleep, the form says so and offers email instead.
import { useState } from 'react';
import { profile } from '../content.js';
import { api } from '../lib/api.js';
import { Arrow } from './Arrow.jsx';

const empty = { name: '', email: '', message: '', website: '' };

export function Contact({ apiState }) {
  const [form, setForm] = useState(empty);
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState(null); // { ok } | { error, fields }

  const asleep = apiState === 'down';
  const update = (field) => (event) => setForm((f) => ({ ...f, [field]: event.target.value }));
  const fieldError = (name) => result?.fields?.[name];

  async function submit(event) {
    event.preventDefault();
    setSending(true);
    setResult(null);
    try {
      await api('/api/contact', { method: 'POST', body: form });
      setResult({ ok: true });
      setForm(empty);
    } catch (error) {
      setResult({
        error:
          error.status === 400 || error.status === 429
            ? error.message
            : `I couldn’t reach the server. Please email me at ${profile.email} instead.`,
        fields: error.fields,
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="station" id="contact" aria-labelledby="contact-title">
      <h2 className="station-title" id="contact-title">
        Say hello
      </h2>
      <div className="contact-cols">
        <div>
          <p className="lead">
            I’m looking for an entry-level cloud or DevOps role from January 2027, in Malaysia or anywhere I can relocate to. Shift work is fine.
          </p>
          <ul className="contact-links">
            <li>
              <a className="sticker sticker--button" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </li>
            <li>
              <a className="sticker sticker--button sticker--alt" href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <Arrow />
              </a>
            </li>
            <li>
              <a className="sticker sticker--button sticker--alt" href={profile.github} target="_blank" rel="noreferrer">
                GitHub <Arrow />
              </a>
            </li>
            {profile.resume && (
              <li>
                <a className="sticker sticker--button sticker--alt" href={profile.resume} target="_blank" rel="noreferrer">
                  Resume (PDF)
                </a>
              </li>
            )}
          </ul>
        </div>

        <form className="contact-form" onSubmit={submit} noValidate>
          {asleep && (
            <p className="form-banner" role="status">
              The contact form sleeps when the API does. Email works:{' '}
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </p>
          )}
          <fieldset disabled={asleep || sending} hidden={asleep}>
            <legend className="visually-hidden">Send me a message</legend>
            <label>
              <span>Your name</span>
              <input name="name" autoComplete="name" value={form.name} onChange={update('name')} aria-invalid={!!fieldError('name')} aria-describedby="err-name" required maxLength={100} />
              <small id="err-name" className="field-error">{fieldError('name')}</small>
            </label>
            <label>
              <span>Email, so I can reply</span>
              <input name="email" type="email" autoComplete="email" value={form.email} onChange={update('email')} aria-invalid={!!fieldError('email')} aria-describedby="err-email" required />
              <small id="err-email" className="field-error">{fieldError('email')}</small>
            </label>
            <label>
              <span>Message</span>
              <textarea name="message" rows={5} value={form.message} onChange={update('message')} aria-invalid={!!fieldError('message')} aria-describedby="err-message" required maxLength={2000} />
              <small id="err-message" className="field-error">{fieldError('message')}</small>
            </label>
            {/* Honeypot: hidden from people, bots fill it in. */}
            <label className="honeypot" aria-hidden="true">
              Website
              <input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={update('website')} />
            </label>
            <button type="submit" className="sticker sticker--button sticker--send">
              {sending ? 'Sending…' : 'Send message'}
            </button>
          </fieldset>
          <p className="form-result" role="status" aria-live="polite">
            {result?.ok && 'Sent. Thank you! I’ll reply by email.'}
            {result?.error && <span className="form-error">{result.error}</span>}
          </p>
        </form>
      </div>
    </section>
  );
}
