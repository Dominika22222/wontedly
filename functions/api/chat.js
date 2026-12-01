// Deprecated: chat is served exclusively by the Cloudflare Worker in src/index.js.
// This stub prevents a Cloudflare Pages deployment from maintaining a second
// OpenRouter integration. Remove this file from the repository if Pages Functions
// are no longer part of the deployment workflow.
export async function onRequest() {
  return new Response(JSON.stringify({
    error: 'Chat is available through the wontedly-site Worker, not Pages Functions.'
  }), {
    status: 410,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store'
    }
  });
}
