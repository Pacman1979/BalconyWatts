// Cloudflare Pages Function — handles POST /subscribe from the waitlist form.
// Requires a D1 database bound to this Pages project with the variable name "DB"
// (Pages project → Settings → Bindings → Add → D1 database binding).
// See email-signup-guide.md for the exact setup steps.

export async function onRequestPost(context) {
  const { request, env } = context;

  let email;
  try {
    const body = await request.json();
    email = (body && body.email ? String(body.email) : '').trim().toLowerCase();
  } catch (err) {
    return json({ ok: false, error: 'Invalid request body' }, 400);
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailPattern.test(email)) {
    return json({ ok: false, error: 'Invalid email address' }, 400);
  }

  if (!env.DB) {
    // The D1 binding hasn't been set up yet on this Pages project.
    return json({ ok: false, error: 'Subscriber storage is not configured yet' }, 500);
  }

  try {
    await env.DB.prepare(
      'INSERT INTO subscribers (email, created_at) VALUES (?, ?)'
    ).bind(email, new Date().toISOString()).run();
  } catch (err) {
    // A UNIQUE constraint violation just means they're already subscribed —
    // treat that as a success rather than an error.
    const message = String((err && err.message) || '').toLowerCase();
    if (!message.includes('unique')) {
      return json({ ok: false, error: 'Could not save your email — please try again' }, 500);
    }
  }

  return json({ ok: true }, 200);
}

function json(data, status) {
  return new Response(JSON.stringify(data), {
    status: status,
    headers: { 'Content-Type': 'application/json' }
  });
}
