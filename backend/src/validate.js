// Checks the contact form before anything is saved.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const text = (value) => (typeof value === 'string' ? value.trim() : '');

export function validateContact(body = {}) {
  // Honeypot: a field hidden from people. Only bots fill it in.
  if (text(body.website)) return { isBot: true };

  const value = { name: text(body.name), email: text(body.email), message: text(body.message) };
  const errors = {};

  if (!value.name) errors.name = 'Please tell me your name.';
  else if (value.name.length > 100) errors.name = 'Name must be 100 characters or fewer.';

  if (!EMAIL.test(value.email) || value.email.length > 200) errors.email = 'Please enter a valid email, so I can reply.';

  if (value.message.length < 10) errors.message = 'Message must be at least 10 characters.';
  else if (value.message.length > 2000) errors.message = 'Message must be 2000 characters or fewer.';

  return Object.keys(errors).length ? { errors } : { value };
}
