const maxBytes = 24 * 1024;
const mailboxes = /^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/;
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const languages = new Set(['it', 'en', 'fr', 'ru']);

function reply(status, body) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
}

function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T12:00:00Z');
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

function todayInItaly() {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Rome' }).format(new Date());
}

export function validateEnquiry(data) {
  const text = key => typeof data[key] === 'string' ? data[key].trim() : '';
  const integer = key => typeof data[key] === 'number' || typeof data[key] === 'string' && /^\d+$/.test(data[key])
    ? Number(data[key]) : NaN;
  const value = {
    name: text('name'), email: text('email'), phone: text('phone'),
    arrival: text('arrival'), departure: text('departure'), message: text('message'),
    adults: integer('adults'), children: integer('children'), language: text('language'),
    privacy: data.privacy === true,
  };
  const fields = [];
  if (value.name.length < 2 || value.name.length > 120 || /[\r\n]/.test(value.name)) fields.push('name');
  if (value.email.length > 254 || !mailboxes.test(value.email)) fields.push('email');
  if (value.phone.length > 40 || /[\r\n]/.test(value.phone)) fields.push('phone');
  if (!validDate(value.arrival) || value.arrival < todayInItaly()) fields.push('arrival');
  if (!validDate(value.departure) || value.departure <= value.arrival) fields.push('departure');
  if (!Number.isInteger(value.adults) || value.adults < 1 || value.adults > 10) fields.push('adults');
  if (!Number.isInteger(value.children) || value.children < 0 || value.children > 10) fields.push('children');
  if (value.message.length < 10 || value.message.length > 5000) fields.push('message');
  if (!value.privacy) fields.push('privacy');
  if (!languages.has(value.language)) fields.push('language');
  if (text('website')) fields.push('website');
  return { value, fields };
}

function relaySettings(env) {
  const from = (env.ENQUIRY_FROM ?? '').trim();
  const to = (env.ENQUIRY_TO ?? '').trim();
  const key = env.ENQUIRY_API_KEY ?? '';
  const fromAddress = from.match(/<([^<>]+)>$/)?.[1] ?? from;
  if (!key || !mailboxes.test(fromAddress) || !mailboxes.test(to) || /[\r\n]/.test(from)) return null;
  const endpoint = env.ENQUIRY_API_URL || 'https://api.resend.com/emails';
  if (endpoint !== 'https://api.resend.com/emails') {
    let url;
    try { url = new URL(endpoint); } catch { return null; }
    if (env.ENQUIRY_TEST_MODE !== '1' || url.protocol !== 'http:' ||
        !['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname) || !to.endsWith('.test')) return null;
  }
  return { from, to, key, endpoint };
}

function messageFor(value) {
  return [
    'Richiesta preventivo dal sito Lolli Palace Hotel', '',
    `Lingua: ${value.language}`, `Nome: ${value.name}`, `Email: ${value.email}`,
    `Telefono: ${value.phone || '—'}`, `Arrivo: ${value.arrival}`, `Partenza: ${value.departure}`,
    `Adulti: ${value.adults}`, `Bambini: ${value.children}`, '', value.message, '',
    'Informativa privacy presa visione: sì',
  ].join('\n');
}

export async function handleEnquiry(request, env) {
  if (request.method !== 'POST') {
    const result = reply(405, { accepted: false, error: 'method' });
    result.headers.set('Allow', 'POST');
    return result;
  }
  const origin = request.headers.get('Origin');
  if (origin) {
    try {
      if (new URL(origin).host !== new URL(request.url).host) return reply(403, { accepted: false, error: 'origin' });
    } catch { return reply(403, { accepted: false, error: 'origin' }); }
  }
  if (!request.headers.get('Content-Type')?.toLowerCase().startsWith('application/json')) return reply(415, { accepted: false, error: 'content_type' });
  if (Number(request.headers.get('Content-Length')) > maxBytes) return reply(413, { accepted: false, error: 'size' });
  const reader = request.body?.getReader();
  if (!reader) return reply(400, { accepted: false, error: 'json' });
  const chunks = [];
  let length = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > maxBytes) {
      await reader.cancel();
      return reply(413, { accepted: false, error: 'size' });
    }
    chunks.push(value);
  }
  let data;
  try {
    const bytes = new Uint8Array(length);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
    data = JSON.parse(new TextDecoder().decode(bytes));
  } catch { return reply(400, { accepted: false, error: 'json' }); }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return reply(400, { accepted: false, error: 'json' });
  const { value, fields } = validateEnquiry(data);
  if (fields.length) return reply(422, { accepted: false, error: 'validation', fields });
  const requestId = typeof data.requestId === 'string' ? data.requestId : '';
  if (!uuid.test(requestId)) return reply(422, { accepted: false, error: 'validation', fields: ['requestId'] });
  const settings = relaySettings(env);
  if (!settings) return reply(503, { accepted: false, error: 'unconfigured' });
  // The provider deduplicates retries of the same accepted request for 24 hours.
  // A changed message with the same client token must remain a new submission.
  const mail = { from: settings.from, to: [settings.to], reply_to: value.email,
    subject: `Richiesta preventivo · ${value.arrival} · ${value.language.toUpperCase()}`, text: messageFor(value) };
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify(mail)));
  const fingerprint = [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, '0')).join('');
  let result;
  try {
    result = await fetch(settings.endpoint, {
      method: 'POST', headers: { 'Authorization': `Bearer ${settings.key}`, 'Content-Type': 'application/json',
        'Idempotency-Key': `lolli-${requestId}-${fingerprint}` },
      body: JSON.stringify(mail), signal: AbortSignal.timeout(12000), redirect: 'error',
    });
  } catch {
    return reply(504, { accepted: false, error: 'delivery' });
  }
  let response;
  try { response = await result.json(); } catch { response = null; }
  if (!result.ok || typeof response?.id !== 'string' || !response.id) return reply(502, { accepted: false, error: 'delivery' });
  return reply(202, { accepted: true, id: response.id });
}
