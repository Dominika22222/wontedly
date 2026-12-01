# Wontedly

Wontedly is a personality-reflection website focused on four color styles:

- **Red** — drive and decisive action
- **Yellow** — energy and connection
- **Green** — steadiness and support
- **Blue** — clarity and thoughtful care

The website is designed as a reflective starting point, not a scientific personality assessment or diagnosis.

## How the website works

### 1. Landing page

The `index.html` page introduces Wontedly and explains the four color styles. Visitors can navigate to the test or explore a shorter reflection.

The homepage uses `style.css`, along with `app.js` for interactive landing-page cards and reflections.

### 2. 40-question color test

The test is available on `color-test.html`.

A visitor:

1. Starts the test.
2. Answers one question at a time.
3. Chooses an option for each of 40 questions.
4. Uses Previous or Next to move through the test.
5. Receives a final color result and score breakdown.

The question data and navigation are handled in `color-test.js`.

### 3. Scoring

Every answer is associated with one of the four color styles.

`color-test.js` records the selected answer, totals each color, and identifies the highest-scoring color. If more than one color reaches the highest score, the result is displayed as a blend.

The score list is rendered in the browser. `color-result.js` then highlights the leading color and applies it to the result heading and score rows.

### 4. Result page

After the test, visitors see:

- Their main color or color blend
- A short summary
- Scores for every color
- A disclaimer explaining that the result is for reflection
- An optional AI chat
- Buttons to retake the test or explore another reflection

The result description and visual highlighting are intended to be useful conversation starters, not fixed labels.

### 5. Color guide chat

The result page includes a chat section powered by `ai-assistant.js`.

When a visitor sends a message, the browser:

- Adds the visitor's message to the conversation
- Sends the message and the color-result context to the website's `/api/chat` endpoint
- Displays a thinking state while waiting
- Shows the reply or a readable error message

The chat is for reflection only and does not provide medical or psychological advice.

## Frontend files

- `index.html` — main landing page
- `style.css` — shared site styles
- `app.js` — landing-page interactions
- `color-test.html` — test page layout
- `color-test.css` — test layout and controls
- `color-test.js` — questions, answers, scoring, and navigation
- `color-result.css` — result and leading-color styles
- `color-result.js` — result highlighting
- `ai-assistant.css` — chat interface styles
- `ai-assistant.js` — chat form behavior

## Running the frontend

The frontend is plain HTML, CSS, and JavaScript. There is no build step or package installation.

You can serve it locally with:

```bash
python3 -m http.server 8080
```

Then open:

```text
http://localhost:8080
```

Open `color-test.html` to try the full 40-question experience.

## Privacy and results

The quiz is calculated in the visitor's browser. It does not display a scientific diagnosis or claim to measure a person's complete personality.

A chat message can include the visitor's color-result context so the assistant can respond more specifically. The assistant should be presented as reflective guidance, not professional advice.
