export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/status') {
      return jsonResponse({
        ok: true,
        chat: Boolean(env.OPENROUTER_API_KEY),
        openrouterKeyConfigured: Boolean(env.OPENROUTER_API_KEY),
        freeModelRouting: true
      });
    }

    if (url.pathname === '/api/chat') {
      if (request.method === 'OPTIONS') {
        return new Response(null, {
          status: 204,
          headers: {
            'Allow': 'POST, OPTIONS',
            'Cache-Control': 'no-store'
          }
        });
      }

      if (request.method !== 'POST') {
        return jsonResponse({ error: 'Method not allowed' }, 405);
      }

      return handleChat(request, env);
    }

    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response('Static assets are not configured', { status: 500 });
  }
};

async function handleChat(request, env) {
  const apiKey = typeof env.OPENROUTER_API_KEY === 'string'
    ? env.OPENROUTER_API_KEY.trim()
    : '';

  if (!apiKey) {
    return jsonResponse({
      error: 'OPENROUTER_API_KEY is not bound to this production deployment'
    }, 500);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON body' }, 400);
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return jsonResponse({ error: 'Invalid request body' }, 400);
  }

  const message = typeof body.message === 'string' ? body.message.trim() : '';
  if (!message) {
    return jsonResponse({ error: 'Message is required' }, 400);
  }
  if (message.length > 500) {
    return jsonResponse({ error: 'Message is too long' }, 400);
  }

  let resultContext;
  try {
    resultContext = JSON.stringify(body.context ?? {}).slice(0, 6000);
  } catch {
    return jsonResponse({ error: 'Invalid result context' }, 400);
  }

  let response;
  try {
    response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://wontedly-site.dominika-sobczak.workers.dev',
        'X-Title': 'Wontedly Color Guide'
      },
      body: JSON.stringify({
        // Free Models Router: never fall back to a paid model.
        model: 'openrouter/free',
        messages: [
          {
            role: 'system',
            content: 'You are a thoughtful, concise Wontedly color-guide assistant. The color test is for reflection only; it is not a scientific personality test, diagnosis, or mental-health assessment. Do not diagnose or present results as facts. Use a warm, practical tone and offer helpful reflection prompts.'
          },
          {
            role: 'user',
            content: `The user's color-test result context is: ${resultContext}\n\nUser question: ${message}`
          }
        ],
        max_tokens: 500
      })
    });
  } catch (error) {
    return jsonResponse({
      error: `Could not reach OpenRouter: ${error.message || 'network error'}`
    }, 502);
  }

  if (!response.ok) {
    const providerText = await response.text();
    let providerMessage = providerText;
    try {
      const providerJson = JSON.parse(providerText);
      providerMessage = providerJson?.error?.message
        || providerJson?.error
        || providerText;
    } catch {
      // Preserve plain-text provider errors.
    }

    return jsonResponse({
      error: `OpenRouter rejected the free-model request (${response.status}): ${String(providerMessage).slice(0, 500)}`
    }, 502);
  }

  let result;
  try {
    result = await response.json();
  } catch {
    return jsonResponse({ error: 'OpenRouter returned unreadable JSON' }, 502);
  }

  const reply = result?.choices?.[0]?.message?.content;
  if (!reply) {
    return jsonResponse({ error: 'OpenRouter returned no assistant reply' }, 502);
  }

  return jsonResponse({ reply });
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store'
    }
  });
}
