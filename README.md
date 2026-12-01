# Wontedly

Wontedly is a browser-based color reflection website. It offers a 40-question personality-style test, calculates scores for four color styles, and provides an optional AI chat for discussing the result.

The project is intentionally framework-free: HTML, CSS, and vanilla JavaScript run directly in the browser. A Cloudflare Worker serves the static files and provides the chat API.

## Color styles

- **Red:** drive and decisive action
- **Yellow:** energy and connection
- **Green:** steadiness and support
- **Blue:** clarity and thoughtful care

The quiz is reflective and is not a scientific psychological assessment.

## Architecture

```text
index.html              Main landing page
app.js                  Landing-page reflection experience
color-test.html         40-question test page
color-test.js           Quiz questions and browser-side scoring
color-result.js         Main-color highlighting and result presentation
ai-assistant.js         Chat form and /api/chat client
ai-assistant.css        Chat interface styles
src/index.js            Cloudflare Worker entry point
functions/api/chat.js   Deprecated Pages stub; not the active backend
wrangler.toml           Worker and static-assets configuration
```

### Request flow

1. The browser loads the static HTML, CSS, and JavaScript assets.
2. `color-test.js` records answers and calculates color scores locally.
3. `ai-assistant.js` sends the result context and user question to `POST /api/chat`.
4. `src/index.js` validates the request and calls OpenRouter using the server-side `OPENROUTER_API_KEY` secret.
5. The Worker returns the AI reply to the browser.

No quiz answers or chat messages are stored by the application.

## Run locally

This repository has no build step or JavaScript dependencies.

Serve the repository root with any static server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

The chat API is not available from a plain static server. To test the chat locally, run the repository through Wrangler:

```bash
npx wrangler dev
```

## Cloudflare Worker deployment

The Worker is the sole chat backend. It is configured in `wrangler.toml` with:

- Worker name: `wontedly-site`
- Entry point: `src/index.js`
- Static asset directory: repository root
- Static asset binding: `ASSETS`

Deploy with Wrangler:

```bash
npx wrangler deploy
```

Before deploying, create the production secret in Cloudflare:

1. Open **Workers & Pages → wontedly-site**.
2. Open **Settings → Variables and Secrets**.
3. Add a production **Secret** named `OPENROUTER_API_KEY`.
4. Redeploy the Worker.

Never commit an API key to this repository or put it in browser JavaScript.

The secret can also be checked by opening:

```text
https://wontedly-site.dominika-sobczak.workers.dev/api/status
```

The production health response should include:

```json
{"ok":true,"chat":true,"openrouterKeyConfigured":true}
```

## Chat API

### `POST /api/chat`

Request body:

```json
{
  "message": "Why might I score strongly in green?",
  "context": {
    "result": "Your starting color: Green",
    "scores": []
  }
}
```

The backend limits messages to 500 characters and returns a JSON response:

```json
{
  "reply": "A Green-leaning result may point to steadiness and care..."
}
```

Provider or secret configuration errors are returned as JSON with an appropriate HTTP status.

## Files that may need updating

- `color-test.js`: quiz questions and scoring behavior
- `color-result.js`: result-color styling
- `app.js`: landing-page quiz
- `src/index.js`: Worker routing and chat provider integration
- `style.css` and the `*-test` / `*-result` CSS files: appearance
