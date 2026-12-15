const colorInfo = {
  red: { name: 'Red', trait: 'drive and decisive action', color: '#f16c5b', summary: 'You may be energized by taking initiative, making progress, and meeting a clear challenge.' },
  yellow: { name: 'Yellow', trait: 'energy and connection', color: '#e6bf52', summary: 'You may be energized by possibility, expression, and bringing people into the moment.' },
  green: { name: 'Green', trait: 'steadiness and support', color: '#82ae79', summary: 'You may be energized by trust, patience, and creating a sense of care and stability.' },
  blue: { name: 'Blue', trait: 'clarity and thoughtful care', color: '#79a7cf', summary: 'You may be energized by understanding details, thinking things through, and doing careful work.' }
};

// Each response is associated with one of the four color styles. The order rotates
// so a given color is not always represented by the same option position.
const rawQuestions = [
  ['When a new project begins, what do you naturally do first?', ['Clarify the goal and get moving.', 'Share ideas and build excitement.', 'Check how everyone can contribute comfortably.', 'Understand the details and plan carefully.']],
  ['A plan suddenly changes. What is your first instinct?', ['Choose a new direction quickly.', 'Look for the interesting opportunity in it.', 'Help everyone adjust at a manageable pace.', 'Find out what changed and what is now certain.']],
  ['In a group conversation, which role feels most natural?', ['Bring the discussion to a decision.', 'Keep the energy lively and invite ideas.', 'Make sure people feel heard and included.', 'Ask questions that make the topic clearer.']],
  ['When you have a difficult goal, what helps you most?', ['A clear challenge and the freedom to act.', 'Enthusiasm and people to share it with.', 'A steady routine and encouragement.', 'A sound plan and enough information.']],
  ['A friend asks for help at a busy time. What do you tend to do?', ['Work out the quickest practical way to help.', 'Respond warmly and lift their spirits.', 'Make time to listen and offer steady support.', 'Ask what they need and think through a useful solution.']],
  ['What is most satisfying after finishing a task?', ['Seeing a concrete result.', 'Celebrating the experience with others.', 'Knowing the process felt good for everyone.', 'Knowing the work is accurate and complete.']],
  ['When you disagree with someone, what is your usual approach?', ['Say directly what I think and why.', 'Talk it through openly and expressively.', 'Look for common ground and keep the tone respectful.', 'Explain my reasoning and consider the evidence.']],
  ['What kind of work environment helps you do your best?', ['Fast-moving, with room to make decisions.', 'Friendly, energetic, and full of interaction.', 'Calm, supportive, and dependable.', 'Organized, focused, and clear about expectations.']],
  ['When you have several things to do, how do you choose what comes first?', ['Prioritize what will make the biggest impact.', 'Start with what feels inspiring or engaging.', 'Consider who is relying on me and work steadily.', 'Sort the details and make a logical plan.']],
  ['A conversation gets tense. What are you most likely to do?', ['Address the issue directly.', 'Try to ease the tension and reconnect.', 'Stay calm and give people room to speak.', 'Pause to understand exactly what is being said.']],
  ['How do you usually respond to a new idea?', ['Decide whether it can work and take a first step.', 'Get excited and imagine the possibilities.', 'Think about how it will affect people over time.', 'Examine the details, risks, and evidence.']],
  ['What kind of recognition feels most meaningful?', ['Being trusted with an important challenge.', 'Having my enthusiasm and contribution noticed.', 'Knowing people value my support and reliability.', 'Having the quality and care in my work recognized.']],
  ['When you make a decision, what do you rely on most?', ['My judgment and willingness to take responsibility.', 'My instinct about what feels promising.', 'The effect on people and what feels sustainable.', 'Careful comparison of facts and options.']],
  ['What can be hardest when working with other people?', ['Waiting when a decision or action seems clear.', 'Losing momentum when the work feels routine.', 'Speaking up when it might create tension.', 'Moving ahead before the details feel settled.']],
  ['What do you tend to bring to a celebration or gathering?', ['A plan to make things happen.', 'Warmth, stories, and lively conversation.', 'Thoughtfulness about everyone feeling welcome.', 'Attention to the details that make it run smoothly.']],
  ['When something goes wrong, what do you do first?', ['Take charge of the immediate next step.', 'Help people stay hopeful and find another option.', 'Check in on those affected and offer support.', 'Work out what happened and how to prevent it.']],
  ['How do you prefer to learn a new skill?', ['Try it hands-on and improve as I go.', 'Explore it with others and keep it fun.', 'Practice gradually with encouragement.', 'Study the instructions and understand the method.']],
  ['What makes you feel confident about a plan?', ['It has a clear goal and room for action.', 'It feels exciting and people are on board.', 'It is considerate and has a steady pace.', 'It is realistic, detailed, and well thought through.']],
  ['When someone shares good news, what is your natural response?', ['Ask what comes next and how to build on it.', 'Celebrate enthusiastically with them.', 'Take time to share in how it feels for them.', 'Ask thoughtful questions about what it means.']],
  ['What do you usually do with an open afternoon?', ['Choose something purposeful to accomplish.', 'Follow an interesting idea or make social plans.', 'Enjoy familiar comforts or time with people close to me.', 'Organize, read, or focus on an absorbing interest.']],
  ['When a deadline is close, what is most like you?', ['Focus hard and drive toward completion.', 'Bring energy to the final push and keep morale up.', 'Stay steady and help the group keep a manageable pace.', 'Check the work carefully so nothing important is missed.']],
  ['How do you tend to react to a compliment?', ['Appreciate it and turn attention to the next goal.', 'Enjoy the moment and share the good feeling.', 'Feel touched that someone noticed my effort.', 'Wonder specifically what I did well.']],
  ['What matters most to you in a close friendship?', ['Mutual respect and being able to count on each other.', 'Fun, openness, and shared experiences.', 'Trust, consistency, and genuine care.', 'Honesty, depth, and thoughtful understanding.']],
  ['When faced with uncertainty, what helps you move forward?', ['Choosing a direction and learning by doing.', 'Talking it through and staying open to possibilities.', 'Having reassurance and taking one step at a time.', 'Gathering enough information to make a considered choice.']],
  ['Which task would you be most likely to volunteer for?', ['Leading a decision or tackling a difficult target.', 'Presenting an idea or bringing people together.', 'Supporting someone or coordinating a steady process.', 'Reviewing information or improving the quality.']],
  ['What do you notice first in a new place?', ['What is happening and where I can get things started.', 'The people, atmosphere, and interesting possibilities.', 'Whether the space feels comfortable and welcoming.', 'The layout, details, and how things are organized.']],
  ['When you receive feedback, what do you want most?', ['The key point and what action to take.', 'A constructive conversation that feels encouraging.', 'A respectful tone and time to absorb it.', 'Specific examples and a clear rationale.']],
  ['What is your typical approach to a long-term commitment?', ['Set milestones and keep pushing toward the result.', 'Stay inspired by the purpose and people involved.', 'Build a reliable rhythm that can last.', 'Plan carefully and monitor the details.']],
  ['If a meeting is going in circles, what might you do?', ['Suggest a decision and assign next steps.', 'Introduce a fresh angle to bring the energy back.', 'Invite quieter people to share and find agreement.', 'Summarize what is known and identify open questions.']],
  ['What is most likely to make you proud of your work?', ['The impact and progress I helped create.', 'The creativity and enthusiasm I brought to it.', 'The trust and support I offered along the way.', 'The thoughtfulness and quality of the finished result.']],
  ['How do you usually make plans with friends?', ['Pick a time and settle the details efficiently.', 'Suggest something spontaneous and fun.', 'Find an option that works comfortably for everyone.', 'Compare options and confirm the practical details.']],
  ['What is your instinct when someone is being treated unfairly?', ['Speak up firmly and push for change.', 'Stand beside them and rally others to help.', 'Offer personal support and make sure they feel safe.', 'Understand what happened and raise the facts clearly.']],
  ['When you are tired, what kind of task is easiest to keep doing?', ['A focused task with a clear finish line.', 'Something social, creative, or varied.', 'A familiar task that helps someone or keeps things steady.', 'A quiet task that needs concentration and care.']],
  ['What kind of compliment would feel most accurate?', ['“You make things happen.”', '“You make things feel possible.”', '“You help people feel supported.”', '“You notice what matters.”']],
  ['When you have to explain an idea, what do you focus on?', ['The outcome and the decision needed.', 'The story, energy, and possibilities.', 'How it affects people and what support they need.', 'The logic, evidence, and important details.']],
  ['What is your response when a routine becomes repetitive?', ['Look for a faster or more effective way.', 'Add variety or find something more stimulating.', 'Keep the dependable rhythm if it is working for people.', 'Refine the process and make it more consistent.']],
  ['How do you prefer to handle an important responsibility?', ['Take ownership and have authority to act.', 'Share it with people and keep communication open.', 'Work collaboratively with clear mutual support.', 'Know the requirements and have time to do it thoroughly.']],
  ['When you are part of a team, what do you value most?', ['Commitment to results and clear accountability.', 'Positive energy and open exchange of ideas.', 'Respect, cooperation, and reliability.', 'Good preparation and high-quality thinking.']],
  ['What helps you recover after a challenging day?', ['Doing something active that restores a sense of control.', 'Connecting with people or something enjoyable.', 'Quiet comfort and time with someone trusted.', 'Solitude, reflection, or an orderly reset.']],
  ['Which growth opportunity sounds most appealing?', ['Taking on a bigger challenge and making a difference.', 'Expressing ideas and connecting with new people.', 'Building stronger relationships and sustainable habits.', 'Deepening expertise and producing excellent work.']]
];

const colorOrder = ['red', 'yellow', 'green', 'blue'];
const questions = rawQuestions.map(([prompt, choices], questionIndex) => ({
  prompt,
  options: choices.map((text, optionIndex) => ({
    text,
    color: colorOrder[(optionIndex + questionIndex) % colorOrder.length]
  }))
}));

const journeyInfo = {
  red: {
    title: 'Practice purposeful momentum',
    days: [
      ['Choose one clear outcome', 'Before the day starts, name one outcome that would make today feel meaningful.'],
      ['Pause before the push', 'Before reacting quickly, take one breath and ask what result you actually want.'],
      ['Make a small move', 'Take the first concrete action on something you have been postponing.'],
      ['Ask for the real impact', 'Choose a decision and consider who it helps, who it affects, and what may be lost.'],
      ['Lead for ten minutes', 'Take responsibility for one conversation or small task without taking over every detail.'],
      ['Give useful courage', 'Encourage someone by naming what you trust about their ability to act.'],
      ['Review your momentum', 'Notice one thing you started, one result it created, and one next step to continue.']
    ]
  },
  yellow: {
    title: 'Practice hopeful connection',
    days: [
      ['Share one possibility', 'Describe an idea without worrying about whether it is fully proven yet.'],
      ['Start a real conversation', 'Ask someone an open question and let their answer lead the discussion.'],
      ['Change the atmosphere', 'Bring a little warmth, play, or spontaneity into an ordinary moment.'],
      ['Name appreciation', 'Tell someone specifically what their presence or effort added to your day.'],
      ['Create a tiny spark', 'Do something that invites curiosity: try a new route, prompt, or activity.'],
      ['Include one quieter voice', 'Make room for someone who may not naturally enter the conversation.'],
      ['Review your connections', 'Notice who or what energized you and choose one way to stay connected.']
    ]
  },
  green: {
    title: 'Practice steady care',
    days: [
      ['Create a gentle rhythm', 'Choose one small routine you can repeat calmly throughout the day.'],
      ['Offer undemanding support', 'Check in on someone without trying to solve their whole situation.'],
      ['Protect one boundary', 'Notice where you feel stretched and use a kind, clear “not now” or “not for me.”'],
      ['Make space to listen', 'Let someone finish their thought before offering advice or a response.'],
      ['Choose comfortable progress', 'Complete one manageable step instead of waiting for a perfect plan.'],
      ['Reconnect quietly', 'Spend a few minutes with someone or somewhere that makes you feel safe and grounded.'],
      ['Review what sustained you', 'Name one routine, relationship, or kindness you want to continue.']
    ]
  },
  blue: {
    title: 'Practice thoughtful clarity',
    days: [
      ['Write a clear question', 'Turn one concern into a question that can guide your attention today.'],
      ['Sort fact from assumption', 'Write down what you know, what you infer, and what remains uncertain.'],
      ['Study something carefully', 'Give one topic or skill a focused ten-minute period of attention.'],
      ['Explain it simply', 'Describe an idea to yourself in plain language and remove one unnecessary detail.'],
      ['Improve one process', 'Find a small step in a routine that could become clearer or more reliable.'],
      ['Ask for precise feedback', 'Request one specific example or suggestion rather than a general opinion.'],
      ['Review what you learned', 'Notice one insight, one remaining question, and one useful next action.']
    ]
  }
};

const beginButton = document.getElementById('begin');
const quiz = document.getElementById('finder-quiz');
const result = document.getElementById('finder-result');
const prompt = document.getElementById('prompt');
const options = document.getElementById('options');
const continueButton = document.getElementById('continue');
const previousButton = document.getElementById('previous');
let questionIndex = 0;
let answers = Array(questions.length).fill(null);

function begin() {
  questionIndex = 0;
  answers = Array(questions.length).fill(null);
  document.getElementById('finder-intro').classList.remove('hidden');
  document.getElementById('score-list').classList.remove('hidden');
  document.getElementById('result-label').textContent = 'YOUR REFLECTION';
  result.classList.add('hidden');
  quiz.classList.remove('hidden');
  renderQuestion();
  quiz.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderQuestion() {
  const question = questions[questionIndex];
  const completed = questionIndex + 1;
  document.getElementById('question-number').textContent = `Question ${completed} of ${questions.length}`;
  document.getElementById('percent').textContent = `${Math.round((questionIndex / questions.length) * 100)}%`;
  document.querySelector('.finder-progress').setAttribute('aria-valuenow', String(questionIndex));
  document.getElementById('progress-fill').style.width = `${(questionIndex / questions.length) * 100}%`;
  prompt.textContent = question.prompt;
  options.replaceChildren();

  question.options.forEach((option, optionIndex) => {
    const button = document.createElement('button');
    button.className = `finder-option${answers[questionIndex] === optionIndex ? ' selected' : ''}`;
    button.type = 'button';
    button.setAttribute('aria-pressed', String(answers[questionIndex] === optionIndex));
    button.textContent = option.text;
    button.addEventListener('click', () => {
      answers[questionIndex] = optionIndex;
      renderQuestion();
    });
    options.append(button);
  });

  previousButton.style.visibility = questionIndex === 0 ? 'hidden' : 'visible';
  continueButton.disabled = answers[questionIndex] === null;
  continueButton.innerHTML = questionIndex === questions.length - 1 ? 'See my result <span>→</span>' : 'Next <span>→</span>';
}

function showResult() {
  const scores = Object.fromEntries(colorOrder.map(color => [color, 0]));
  answers.forEach((answerIndex, index) => {
    if (answerIndex !== null) scores[questions[index].options[answerIndex].color] += 1;
  });
  const ranked = [...colorOrder].sort((a, b) => scores[b] - scores[a]);
  const highest = scores[ranked[0]];
  const leaders = ranked.filter(color => scores[color] === highest);
  const leadNames = leaders.map(color => colorInfo[color].name).join(' + ');
  document.getElementById('result-heading').textContent = leaders.length > 1 ? `Your color blend: ${leadNames}` : `Your starting color: ${leadNames}`;
  document.getElementById('result-copy').textContent = leaders.length > 1
    ? `Your answers connect most strongly with ${leadNames}. You may recognize a blend of ${leaders.map(color => colorInfo[color].trait).join(' and ')}. Use these as useful clues, not strict categories.`
    : `${colorInfo[ranked[0]].summary} This is a helpful place to start exploring—not a box or a complete description of you.`;

  const scoreList = document.getElementById('score-list');
  scoreList.classList.remove('hidden');
  scoreList.replaceChildren();
  ranked.forEach(color => {
    const info = colorInfo[color];
    const row = document.createElement('div');
    row.className = 'score-row';
    const label = document.createElement('div');
    label.className = 'score-label';
    const name = document.createElement('strong');
    name.textContent = info.name;
    const trait = document.createElement('span');
    trait.textContent = info.trait;
    label.append(name, trait);
    const track = document.createElement('div');
    track.className = 'score-track';
    track.setAttribute('role', 'img');
    track.setAttribute('aria-label', `${info.name}: ${scores[color]} of ${questions.length}`);
    const fill = document.createElement('span');
    fill.style.width = `${(scores[color] / questions.length) * 100}%`;
    fill.style.backgroundColor = info.color;
    track.append(fill);
    const number = document.createElement('span');
    number.className = 'score-number';
    number.textContent = `${scores[color]} / ${questions.length}`;
    row.append(label, track, number);
    scoreList.append(row);
  });

  quiz.classList.add('hidden');
  result.classList.remove('hidden');
  initializeJourney(ranked[0]);
  result.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

beginButton.addEventListener('click', begin);
document.getElementById('retake').addEventListener('click', begin);
previousButton.addEventListener('click', () => {
  if (questionIndex > 0) {
    questionIndex -= 1;
    renderQuestion();
  }
});
continueButton.addEventListener('click', () => {
  if (answers[questionIndex] === null) return;
  if (questionIndex < questions.length - 1) {
    questionIndex += 1;
    renderQuestion();
  } else {
    showResult();
  }
});

function initializeJourney(primaryColor, reflectionPlan = null) {
  const journey = document.getElementById('color-journey');
  const map = document.getElementById('journey-map');
  const current = document.getElementById('journey-current');
  const progress = document.getElementById('journey-progress');
  const calendar = document.getElementById('journey-calendar');
  const calendarToggle = document.getElementById('journey-calendar-toggle');
  const calendarGrid = document.getElementById('calendar-grid');
  const calendarMonth = document.getElementById('calendar-month');
  const googleCalendarLink = document.getElementById('google-calendar-link');
  if (!journey || !map || !current || !progress || !calendar || !calendarToggle || !calendarGrid || !calendarMonth || !googleCalendarLink) return;

  const isReflectionPlan = Boolean(reflectionPlan);
  const storageKey = isReflectionPlan
    ? `wontedly-reflection-journey-${primaryColor}-v1`
    : 'wontedly-color-journey-v1';
  const today = new Date();
  const todayString = formatLocalDate(today);
  let state;
  try {
    state = JSON.parse(localStorage.getItem(storageKey));
  } catch {
    state = null;
  }

  const hasValidProgress = state?.primaryColor === primaryColor && Array.isArray(state.completed) && state.completed.length === 7;
  const hasValidReflectionDays = Array.isArray(state?.days) && state.days.length === 7;
  if (isReflectionPlan && (!hasValidProgress || !hasValidReflectionDays)) {
    state = {
      ...reflectionPlan,
      primaryColor,
      startDate: reflectionPlan.startDate || todayString,
      completed: Array(7).fill(false)
    };
  } else if (!isReflectionPlan && !hasValidProgress) {
    state = {
      primaryColor,
      startDate: todayString,
      completed: Array(7).fill(false)
    };
  } else if (!state.startDate) {
    state.startDate = state.startedAt ? formatLocalDate(new Date(state.startedAt)) : todayString;
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(state.startDate) || Number.isNaN(parseLocalDate(state.startDate).getTime())) {
    state.startDate = todayString;
  }

  const planInfo = isReflectionPlan ? state : journeyInfo[primaryColor];
  const journeySourceLabel = document.getElementById('journey-source-label');
  journeySourceLabel.textContent = isReflectionPlan
    ? `${colorInfo[primaryColor].name.toUpperCase()} REFLECTION JOURNEY`
    : 'YOUR 7-DAY COLOR JOURNEY';
  document.getElementById('journey-title').textContent = isReflectionPlan
    ? `Practice your ${colorInfo[primaryColor].name.toLowerCase()} reflection`
    : 'Turn your starting color into a practice';

  let activeDay = state.completed.findIndex(isComplete => !isComplete);
  if (activeDay === -1) activeDay = 6;
  let shownDay = activeDay;
  const journeyStart = parseLocalDate(state.startDate);
  let visibleMonth = new Date(journeyStart.getFullYear(), journeyStart.getMonth(), 1);
  const journeyDates = planInfo.days.map((_, index) => {
    const date = new Date(journeyStart);
    date.setDate(date.getDate() + index);
    return formatLocalDate(date);
  });

  function formatLocalDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function parseLocalDate(dateString) {
    const [year, month, day] = dateString.split('-').map(Number);
    return new Date(year, month - 1, day);
  }

  function formatDisplayDate(dateString, options = { weekday: 'long', month: 'long', day: 'numeric' }) {
    return new Intl.DateTimeFormat(undefined, options).format(parseLocalDate(dateString));
  }

  function addDays(date, amount) {
    const result = new Date(date);
    result.setDate(result.getDate() + amount);
    return result;
  }

  function escapeCalendarText(value) {
    return value.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
  }

  function foldCalendarLine(line) {
    const folded = [];
    let currentLine = '';
    let byteCount = 0;
    const encoder = new TextEncoder();
    for (const character of line) {
      const characterBytes = encoder.encode(character).length;
      if (byteCount + characterBytes > 73) {
        folded.push(currentLine);
        currentLine = ` ${character}`;
        byteCount = 1 + characterBytes;
      } else {
        currentLine += character;
        byteCount += characterBytes;
      }
    }
    folded.push(currentLine);
    return folded.join('\r\n');
  }

  function downloadCalendarFile() {
    const timestamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const events = planInfo.days.map(([title, promptText], index) => {
      const date = parseLocalDate(journeyDates[index]);
      const endDate = formatLocalDate(addDays(date, 1)).replace(/-/g, '');
      const startDate = journeyDates[index].replace(/-/g, '');
      const description = escapeCalendarText(`${promptText}\n\nColor: ${colorInfo[primaryColor].name}. For personal reflection.`);
      return [
        'BEGIN:VEVENT',
        `UID:wontedly-${isReflectionPlan ? 'reflection' : 'color-test'}-${primaryColor}-day-${index + 1}-${journeyDates[index]}@wontedly`,
        `DTSTAMP:${timestamp}`,
        `DTSTART;VALUE=DATE:${startDate}`,
        `DTEND;VALUE=DATE:${endDate}`,
        `SUMMARY:${escapeCalendarText(`Wontedly ${isReflectionPlan ? 'Reflection' : 'Color Test'}: ${title}`)}`,
        `DESCRIPTION:${description}`,
        'END:VEVENT'
      ];
    });
    const calendarText = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Wontedly//Color Journey//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      ...events.flat(),
      'END:VCALENDAR'
    ].map(foldCalendarLine).join('\r\n');
    const file = new Blob([calendarText], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'wontedly-color-journey.ics';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const save = () => {
    localStorage.setItem(storageKey, JSON.stringify(state));
  };

  const renderProgress = () => {
    const count = state.completed.filter(Boolean).length;
    progress.textContent = `${count} of 7 complete`;
    journey.classList.toggle('is-complete', count === 7);
  };

  const renderMap = () => {
    map.replaceChildren();
    const firstIncomplete = state.completed.findIndex(isComplete => !isComplete);
    const availableThrough = firstIncomplete === -1 ? 6 : firstIncomplete;

    planInfo.days.forEach(([title], index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'journey-node';
      button.dataset.day = String(index);
      button.innerHTML = `<span class="journey-node-number">${String(index + 1).padStart(2, '0')}</span><span class="journey-node-dot" aria-hidden="true"></span><span class="journey-node-title">${title}</span>`;
      button.setAttribute('aria-label', `Day ${index + 1}: ${title}`);
      button.setAttribute('aria-pressed', String(shownDay === index));

      if (state.completed[index]) button.classList.add('is-complete');
      if (index === shownDay) button.classList.add('is-active');
      if (index > availableThrough) {
        button.classList.add('is-locked');
        button.disabled = true;
        button.setAttribute('aria-label', `Day ${index + 1} unlocks after the previous day`);
      }

      button.addEventListener('click', () => {
        shownDay = index;
        renderMap();
        renderCurrent();
      });
      map.append(button);
    });

    renderProgress();
  };

  const renderCalendar = () => {
    calendarGrid.replaceChildren();
    calendarMonth.textContent = new Intl.DateTimeFormat(undefined, { month: 'long', year: 'numeric' }).format(visibleMonth);

    ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].forEach(day => {
      const weekday = document.createElement('span');
      weekday.className = 'calendar-weekday';
      weekday.textContent = day;
      calendarGrid.append(weekday);
    });

    const firstWeekday = (new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1).getDay() + 6) % 7;
    for (let blank = 0; blank < firstWeekday; blank += 1) {
      const spacer = document.createElement('span');
      spacer.className = 'calendar-spacer';
      spacer.setAttribute('aria-hidden', 'true');
      calendarGrid.append(spacer);
    }

    const daysInMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 0).getDate();
    for (let day = 1; day <= daysInMonth; day += 1) {
      const date = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), day);
      const dateString = formatLocalDate(date);
      const journeyDay = journeyDates.indexOf(dateString);
      if (journeyDay === -1) {
        const emptyDate = document.createElement('span');
        emptyDate.className = 'calendar-date is-outside-journey';
        emptyDate.textContent = String(day);
        calendarGrid.append(emptyDate);
        continue;
      }

      const dateButton = document.createElement('button');
      dateButton.type = 'button';
      dateButton.className = 'calendar-date is-journey-date';
      dateButton.textContent = String(day);
      dateButton.setAttribute('aria-label', `${formatDisplayDate(dateString)}, day ${journeyDay + 1}: ${planInfo.days[journeyDay][0]}${state.completed[journeyDay] ? ', completed' : ''}`);
      dateButton.setAttribute('aria-pressed', String(shownDay === journeyDay));
      if (state.completed[journeyDay]) dateButton.classList.add('is-complete');
      if (shownDay === journeyDay) dateButton.classList.add('is-selected');
      dateButton.addEventListener('click', () => {
        shownDay = journeyDay;
        renderCalendar();
        renderMap();
        renderCurrent();
      });
      calendarGrid.append(dateButton);
    }
  };

  const renderCurrent = () => {
    const [title, promptText] = planInfo.days[shownDay];
    const isComplete = state.completed[shownDay];
    const isLocked = shownDay > state.completed.findIndex(isComplete => !isComplete) && state.completed.includes(false);
    current.replaceChildren();

    const meta = document.createElement('span');
    meta.className = 'journey-day-meta';
    meta.textContent = `DAY ${String(shownDay + 1).padStart(2, '0')} · ${formatDisplayDate(journeyDates[shownDay])} · ${planInfo.title}`;

    const heading = document.createElement('h4');
    heading.textContent = title;

    const copy = document.createElement('p');
    copy.textContent = promptText;

    const actions = document.createElement('div');
    actions.className = 'journey-actions';

    if (isLocked) {
      const lockedMessage = document.createElement('p');
      lockedMessage.className = 'journey-locked-message';
      lockedMessage.textContent = 'Complete the previous day to unlock this activity.';
      actions.append(lockedMessage);
    } else {
      const completeButton = document.createElement('button');
      completeButton.type = 'button';
      completeButton.className = 'button journey-complete';
      completeButton.textContent = isComplete ? 'Completed — undo' : 'Complete this day';
      completeButton.addEventListener('click', () => {
        const wasComplete = state.completed[shownDay];
        state.completed[shownDay] = !wasComplete;
        if (wasComplete && shownDay < state.completed.length - 1) {
          for (let index = shownDay + 1; index < state.completed.length; index += 1) {
            state.completed[index] = false;
          }
        }
        save();
        const nextIncomplete = state.completed.findIndex(isComplete => !isComplete);
        shownDay = nextIncomplete === -1 ? 6 : nextIncomplete;
        visibleMonth = new Date(parseLocalDate(journeyDates[shownDay]).getFullYear(), parseLocalDate(journeyDates[shownDay]).getMonth(), 1);
        renderCalendar();
        renderMap();
        renderCurrent();
      });
      actions.append(completeButton);
    }

    const resetButton = document.createElement('button');
    resetButton.type = 'button';
    resetButton.className = 'text-button journey-reset';
    resetButton.textContent = 'Restart journey';
    resetButton.addEventListener('click', () => {
      state.completed = Array(7).fill(false);
      const restartDate = new Date();
      state.startDate = formatLocalDate(restartDate);
      shownDay = 0;
      visibleMonth = new Date(restartDate.getFullYear(), restartDate.getMonth(), 1);
      journeyDates.forEach((_, index) => {
        const date = new Date(restartDate);
        date.setDate(date.getDate() + index);
        journeyDates[index] = formatLocalDate(date);
      });
      save();
      renderCalendar();
      renderMap();
      renderCurrent();
    });
    actions.append(resetButton);

    current.append(meta, heading, copy, actions);

    const startDate = journeyDates[shownDay].replace(/-/g, '');
    const endDate = formatLocalDate(addDays(parseLocalDate(journeyDates[shownDay]), 1)).replace(/-/g, '');
    const googleTitle = `Wontedly ${isReflectionPlan ? 'Reflection' : 'Color Test'}: ${title}`;
    const googleDetails = `${promptText}\n\nColor: ${colorInfo[primaryColor].name}. For personal reflection.`;
    googleCalendarLink.href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(googleTitle)}&dates=${startDate}/${endDate}&details=${encodeURIComponent(googleDetails)}`;
    googleCalendarLink.setAttribute('aria-label', `Add ${title} on ${formatDisplayDate(journeyDates[shownDay])} to Google Calendar`);
  };

  const renderPlanSwitch = () => {
    const switchLink = document.getElementById('journey-switch');
    let otherPlan = null;
    let switchHref = '';
    let switchLabel = '';

    if (isReflectionPlan) {
      otherPlan = readStoredJourney('wontedly-color-journey-v1');
      if (otherPlan?.primaryColor && Array.isArray(otherPlan.completed) && otherPlan.completed.length === 7) {
        switchHref = 'color-test.html?journey=color-test';
        switchLabel = 'Switch to your Color Test journey';
      }
    } else {
      for (const color of colorOrder) {
        const reflection = readStoredJourney(`wontedly-reflection-journey-${color}-v1`);
        if (reflection?.primaryColor === color && Array.isArray(reflection.completed) && reflection.completed.length === 7) {
          otherPlan = reflection;
          switchHref = `color-test.html?journey=reflection&color=${encodeURIComponent(color)}`;
          switchLabel = `Switch to your ${colorInfo[color].name} reflection`;
          break;
        }
      }
    }

    if (otherPlan) {
      switchLink.href = switchHref;
      switchLink.textContent = switchLabel;
      switchLink.classList.remove('hidden');
    }
  };

  function readStoredJourney(key) {
    const saved = localStorage.getItem(key);
    if (!saved) return null;
    try {
      return JSON.parse(saved);
    } catch {
      return null;
    }
  }

  calendarToggle.addEventListener('click', () => {
    const isOpening = calendar.classList.contains('hidden');
    calendar.classList.toggle('hidden', !isOpening);
    calendarToggle.setAttribute('aria-expanded', String(isOpening));
    calendarToggle.innerHTML = isOpening ? 'Close calendar' : 'Open calendar';
    if (isOpening) renderCalendar();
  });
  document.getElementById('calendar-previous-month').addEventListener('click', () => {
    visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1);
    renderCalendar();
  });
  document.getElementById('calendar-next-month').addEventListener('click', () => {
    visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1);
    renderCalendar();
  });
  document.getElementById('download-journey-calendar').addEventListener('click', downloadCalendarFile);

  save();
  journey.classList.remove('hidden');
  renderPlanSwitch();
  renderMap();
  renderCurrent();
}

function openSavedJourneyFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const journeyMode = params.get('journey');
  if (journeyMode !== 'reflection' && journeyMode !== 'color-test') return;

  const reflectionColor = params.get('color');
  if (journeyMode === 'reflection' && !colorOrder.includes(reflectionColor)) return;

  const storageKey = journeyMode === 'reflection'
    ? `wontedly-reflection-journey-${reflectionColor}-v1`
    : 'wontedly-color-journey-v1';
  let savedJourney;
  try {
    const stored = localStorage.getItem(storageKey);
    if (!stored) return;
    savedJourney = JSON.parse(stored);
  } catch {
    return;
  }

  const primaryColor = journeyMode === 'reflection' ? reflectionColor : savedJourney.primaryColor;
  if (!colorOrder.includes(primaryColor) || !Array.isArray(savedJourney.completed) || savedJourney.completed.length !== 7) return;
  if (journeyMode === 'reflection' && (!Array.isArray(savedJourney.days) || savedJourney.days.length !== 7)) return;

  const colorSwatches = { red: '#a93d34', yellow: '#b28a2b', green: '#4c6d59', blue: '#3d6a8c' };
  document.getElementById('finder-intro').classList.add('hidden');
  quiz.classList.add('hidden');
  result.classList.remove('hidden');
  result.style.setProperty('--result-color', colorSwatches[primaryColor]);
  document.getElementById('result-label').textContent = journeyMode === 'reflection' ? 'YOUR COLOR REFLECTION' : 'YOUR SAVED COLOR TEST JOURNEY';
  document.getElementById('result-heading').textContent = journeyMode === 'reflection'
    ? `Your ${colorInfo[primaryColor].name} reflection`
    : `Your ${colorInfo[primaryColor].name} Color Test journey`;
  document.getElementById('result-copy').textContent = journeyMode === 'reflection'
    ? savedJourney.summary
    : 'Continue your saved seven-day practice based on your Color Test result.';
  document.getElementById('score-list').classList.add('hidden');
  initializeJourney(primaryColor, journeyMode === 'reflection' ? savedJourney : null);
  result.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', openSavedJourneyFromUrl, { once: true });
} else {
  openSavedJourneyFromUrl();
}
