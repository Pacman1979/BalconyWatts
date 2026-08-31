// Cloudflare Pages Function — handles POST /subscribe from the waitlist form.
// Requires a KV namespace bound to this Pages project with the variable name
// "SUBSCRIBERS" (Pages project → Settings → Bindings → Add → KV namespace binding).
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

  if (!env.SUBSCRIBERS) {
    // The KV binding hasn't been set up yet on this Pages project.
    return json({ ok: false, error: 'Subscriber storage is not configured yet' }, 500);
  }

  try {
    // Using the email itself as the key means signing up twice just
    // overwrites the same entry — no duplicate-handling logic needed.
    await env.SUBSCRIBERS.put(email, new Date().toISOString());
  } catch (err) {
    return json({ ok: false, error: 'Could not save your email — please try again' }, 500);
  }

  return json({ ok: true }, 200);
}

function json(data, status) {
  return new Response(JSON.stringify(data), {
    status: status,
    headers: { 'Content-Type': 'application/json' }
  });
}
