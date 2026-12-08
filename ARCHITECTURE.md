# Wontedly — Architecture

This document describes the deployed application structure and the flow of quiz and chat requests. For the product concept and visitor experience, see [README.md](README.md).

## Visual architecture

```mermaid
flowchart LR
    subgraph Browser[Visitor device · browser]
        Pages[Static pages\nindex.html · color-test.html]
        Quiz[Quiz logic and local scoring\ncolor-test.js]
        Result[Result presentation\ncolor-result.js]
        ChatUI[Chat interface\nai-assistant.js]
        Pages --> Quiz --> Result
        Result --> ChatUI
    end

    subgraph Cloudflare[Cloudflare Worker · wontedly-site]
        Assets[Static assets binding\nASSETS]
        Worker[src/index.js]
        Secret[Secret\nOPENROUTER_API_KEY]
        Assets --> Pages
        Worker -. reads .-> Secret
    end

    OpenRouter[OpenRouter Free Models Router\nopenrouter/free]

    Pages <-->|Serve HTML, CSS, JS| Assets
    ChatUI -->|POST /api/chat\nmessage + result context| Worker
    Worker -->|HTTPS completion request| OpenRouter
    OpenRouter -->|Free-model reply or error| Worker
    Worker -->|JSON reply or error| ChatUI

    NoteQuiz[Quiz answers stay in browser memory]
    NoteChat[No database or chat-history persistence]
    Quiz -.-> NoteQuiz
    ChatUI -.-> NoteChat
```

**At a glance:** the quiz path stays in the browser. The chat path goes from the browser to the Cloudflare Worker and then to OpenRouter's free-model router. The Worker keeps the API key server-side. The router is configured to select free models only; if free models are unavailable or limits are reached, chat can fail rather than falling back to a paid model.

For a standalone, styled visual version, open [architecture.html](architecture.html).

## Components and ownership

| Component | Responsibility |
| --- | --- |
| `index.html` + `app.js` | Landing page and its color reflection experience. |
| `color-test.html` + `color-test.js` | 40-question test, answer state, navigation, score calculation, and result rendering in the browser. |
| `color-result.js` | Enhances the result display by highlighting the leading color. |
| `ai-assistant.js` | Reads the displayed result context, submits a chat message to the same-origin `/api/chat` endpoint, and renders the response or an error. |
| `src/index.js` | Cloudflare Worker entry point. Routes API requests, serves the static asset binding, validates chat input, and calls OpenRouter's free-model router. |
| `wrangler.toml` | Names the Worker, points to `src/index.js`, and configures the repository root as static assets through the `ASSETS` binding. |
| `functions/api/chat.js` | Deprecated Cloudflare Pages stub that returns HTTP 410. It is not the active chat implementation. |
| OpenRouter Free Models Router | Routes requests to an available free model. Free-model availability and rate limits are controlled by the provider. |

## Request and data flows

### Static site and quiz

1. A visitor requests a page; the Cloudflare Worker serves it through the `ASSETS` binding.
2. The browser loads the page's HTML, CSS, and JavaScript.
3. On `color-test.html`, `color-test.js` keeps selected answers in browser memory and calculates the four color scores when the visitor completes the questions.
4. `color-result.js` observes the result section and decorates the leading color. No quiz-answer submission to the Worker is part of this flow.

### AI chat

1. `ai-assistant.js` reads the visitor's message and the result heading, summary, and score rows from the page.
2. It posts `{ message, context }` as JSON to the same-origin `POST /api/chat` route. The browser limits the message field to 500 characters; the Worker also enforces that limit and truncates serialized context to 6,000 characters.
3. `src/index.js` reads `OPENROUTER_API_KEY` from its environment. The key stays server-side.
4. The Worker sends the prompt to `https://openrouter.ai/api/v1/chat/completions` with model `openrouter/free`. This router is intended to select from free models only; there is no paid-model fallback configured by this application.
5. The Worker returns `{ reply }`, or a JSON error; the browser updates the pending chat message accordingly.

The chat message and result summary/scores are sent to OpenRouter when chat is used. The quiz answers themselves are not sent as individual answers. This repository does not implement a database or save chat history.

## Runtime configuration

`wrangler.toml` configures the `wontedly-site` Worker with `src/index.js` as its entry point and `.` as its static asset directory. Configure `OPENROUTER_API_KEY` as a Cloudflare Worker secret for the deployed environment. `/api/status` reports whether a non-empty key is bound; that check does **not** validate the key, free-model availability, rate limits, or provider access.

The Pages function under `functions/api/chat.js` is deliberately disabled with HTTP 410 to avoid a second active chat implementation. The Worker is the intended backend.

## Bottlenecks and failure boundaries

- **External AI call is the chat latency bottleneck.** Each chat request waits synchronously for OpenRouter. Provider latency is directly visible to the visitor; the chat UI displays a “Thinking…” state while waiting.
- **Free-model availability and limits constrain chat.** The free model pool and provider request limits can change. If free models are unavailable or a limit is reached, the request may fail. This application does not configure a paid-model fallback.
- **Key presence is not a successful chat test.** `/api/status` confirms only that a key value is bound; it does not verify that the key works or that free-model requests are currently available.
- **No persistence or conversation memory.** A page reload loses the displayed chat and current quiz state. Each chat request includes the result context and current question, but not earlier messages.
- **Quiz is independent of chat.** Since scoring runs in the browser, an OpenRouter outage or free-model limit should not prevent completing or viewing the quiz.
- **External fonts.** The pages load DM Sans and Manrope from Google Fonts; if that service is unavailable, the CSS fallback fonts are used.

## Main source files

- Worker routing and provider integration: [`src/index.js`](src/index.js)
- Static asset and Worker configuration: [`wrangler.toml`](wrangler.toml)
- Test and result page: [`color-test.html`](color-test.html), [`color-test.js`](color-test.js), [`color-result.js`](color-result.js)
- Chat UI and client request: [`ai-assistant.js`](ai-assistant.js)
- Deprecated Pages endpoint: [`functions/api/chat.js`](functions/api/chat.js)
