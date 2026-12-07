import { useState, useEffect } from 'react';
import './App.css';
import { generateMathQuestions } from './mathQuestions.js';

const GAME_SECONDS = 30;
const WARNING_SECONDS = 10;
const INTRO_MS = 2000;
const QUESTIONS_PER_GAME = 50;

const GENRES = {
  science: { label: '🔬 Science', category: 17, pickColor: '#007bff' },
  history: { label: '📜 History', category: 23, pickColor: '#8b4513' },
  maths: { label: '➗ Maths', category: 19, pickColor: '#2e7d32' },
};
const DIFFICULTIES = {
  student:    { label: 'Student',    icon: '✏️', api: 'easy' },
  enthusiast: { label: 'Enthusiast', icon: '🤓', api: 'medium' },
  expert:     { label: 'Expert',     icon: '🎓', api: 'hard' },
};

const THEMES = {
  science: { background: 'linear-gradient(135deg, #0f2027, #2c5364)', textColor: '#fff' },
  history: { background: 'linear-gradient(135deg, #3e2723, #8d6e63)', textColor: '#fff' },
  maths:   { background: 'linear-gradient(135deg, #1b3b2f, #2f5d50)', textColor: '#fff' },
  default: { background: 'linear-gradient(135deg, #5D4235, #1E96A6)', textColor: '#fff' },
};

const shuffle = (list) => {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

// Mixed difficulty, multiple choice. url3986 encoding avoids HTML entities
async function requestQuestions(category, difficulty, amount) {
  const url =
    `https://opentdb.com/api.php?amount=${amount}` +
    `&category=${category}&difficulty=${difficulty}&type=multiple&encode=url3986`;

  const res = await fetch(url);
  if (!res.ok) throw new Error('Could not reach the question server.');
  return res.json();
}

async function fetchQuestions(category, difficulty) {
  let data = await requestQuestions(category, difficulty, QUESTIONS_PER_GAME);

  if (data.response_code === 1) {
    await new Promise((resolve) => setTimeout(resolve, 5500));
    data = await requestQuestions(category, difficulty, 10); // the retry inside the code === 1 block;
  }

  if (data.response_code === 5) {
    throw new Error('Too many requests. Wait a few seconds and try again.');
  }
  if (data.response_code !== 0) {
    throw new Error('No questions came back. Try again.');
  }

  return data.results.map((item) => {
    const answer = decodeURIComponent(item.correct_answer);
    const wrong = item.incorrect_answers.map(decodeURIComponent);
    return {
      q: decodeURIComponent(item.question),
      answer,
      options: shuffle([...wrong, answer]),
    };
  });
}

function App() {
  // screen: 'name' | 'genre' | 'difficulty' |'loading' | 'error' | 'intro' | 'playing' | 'results'
  const [screen, setScreen] = useState('name');
  const [username, setUsername] = useState('');
  const [genre, setGenre] = useState(null);
  const [difficulty, setDifficulty] = useState('enthusiast');
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_SECONDS);
  const [errorMessage, setErrorMessage] = useState('');

  const themeKey = screen === 'name' || screen === 'genre' ? 'default' : genre;
  const theme = THEMES[themeKey] ?? THEMES.default;
  const allAnswered = questions.length > 0 && answered === questions.length;

  const startGame = async (chosenGenre) => {
    setGenre(chosenGenre);
    setScreen('loading');
    try {
      // Maths is generated in code; Science and History come from the API
      const level = DIFFICULTIES[difficulty].api;
      const loaded =
        chosenGenre === 'maths'
          ? generateMathQuestions(level)
          : await fetchQuestions(GENRES[chosenGenre].category, level);
      setQuestions(loaded);
      setCurrentQ(0);
      setScore(0);
      setAnswered(0);
      setTimeLeft(GAME_SECONDS);
      setScreen('intro');
    } catch (err) {
      setErrorMessage(err.message);
      setScreen('error');
    }
  };

  const resetAll = () => {
    setScreen('name');
    setUsername('');
    setGenre(null);
    setQuestions([]);
    setCurrentQ(0);
    setScore(0);
    setAnswered(0);
    setTimeLeft(GAME_SECONDS);
    setErrorMessage('');
  };

  // Intro screen -> game
  useEffect(() => {
    if (screen !== 'intro') return;
    const id = setTimeout(() => setScreen('playing'), INTRO_MS);
    return () => clearTimeout(id);
  }, [screen]);

  // Countdown: only ticks while playing, stops the moment the game ends
  useEffect(() => {
    if (screen !== 'playing') return;
    if (timeLeft === 0) {
      setScreen('results');
      return;
    }
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [screen, timeLeft]);

  // Keep the page background and text colour in sync with the theme
  useEffect(() => {
    document.body.style.background = theme.background;
    document.body.style.color = theme.textColor;
    return () => {
      document.body.style.background = '';
      document.body.style.color = '';
    };
  }, [theme]);

  const handleAnswer = (selected) => {
    if (selected === questions[currentQ].answer) {
      setScore((s) => s + 1);
    }
    setAnswered((a) => a + 1);

    if (currentQ < questions.length - 1) {
      setCurrentQ((c) => c + 1);
    } else {
      setScreen('results');
    }
  };

  const handleNameSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      setUsername(username.trim());
      setScreen('genre');
    }
  };

  const renderScreen = () => {
    switch (screen) {
      case 'name':
        return (
          <form className="start-screen" onSubmit={handleNameSubmit}>
            <h2>Enter Your Name</h2>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Your name"
              autoFocus
            />
            <button type="submit" disabled={!username.trim()}>
              Start
            </button>
          </form>
        );

      case 'genre':
        return (
          <div className="genre-select">
            <h2>Pick your genre and difficulty, {username}</h2>
            <div className="difficulty-select">
              {Object.entries(DIFFICULTIES).map(([key, d]) => (
                <button
                  key={key}
                  className={difficulty === key ? 'selected' : ''}
                  aria-pressed={difficulty === key}
                  onClick={() => setDifficulty(key)}
                >
                  <span className="difficulty-icon" aria-hidden="true">{d.icon}</span>
                  <span>{d.label}</span>
                </button>
              ))}
            </div>
            {Object.entries(GENRES).map(([key, g]) => (
              <button
                key={key}
                onClick={() => startGame(key)}
                style={{ backgroundColor: g.pickColor }}
              >
                {g.label}
              </button>
            ))}
          </div>
        );

      case 'loading':
        return (
          <div className="loading fade">
            <h2>Loading questions…</h2>
          </div>
        );

      case 'error':
        return (
          <div className="error fade">
            <h2>Something went wrong</h2>
            <p>{errorMessage}</p>
            <button className="btn-primary" onClick={() => startGame(genre)}>Try Again</button>
            <button className="btn-secondary" onClick={() => setScreen('genre')}>Pick Another Genre</button>
          </div>
        );

      case 'intro':
        return (
          <div className="intro fade">
            <h2>Get Ready, {username}!</h2>
            <p>You have {GAME_SECONDS} seconds, think fast!</p>
          </div>
        );

      case 'results':
        return (
          <div className="results fade">
            {allAnswered ? (
              <>
                <h2>Wow, {username}!</h2>
                <p>
                  You crushed it answered all {questions.length} questions with{' '}
                  {timeLeft}s to spare!
                </p>
                <p>Score: {score} / {answered}</p>
                <p>Thanks for playing, legend!</p>
              </>
            ) : (
              <>
                <h2>Game Over, {username}!</h2>
                <p>You're fast, but you weren't fast enough!</p>
                <p>Score: {score} / {answered}</p>
              </>
            )}
            <button className="btn-primary" onClick={() => startGame(genre)}>Play Again?</button>
            <button className="btn-secondary" onClick={resetAll}>Nope.</button>
          </div>
        );

      case 'playing': {
        const barPercent = (timeLeft / GAME_SECONDS) * 100;
        const barColor = timeLeft <= WARNING_SECONDS ? '#e53935' : '#43a047';
        return (
          <div className="game fade">
            <div className="timer">Time Left: {timeLeft}s</div>
            <div
              className="timer-bar"
              style={{
                height: 10,
                borderRadius: 5,
                overflow: 'hidden',
                background: 'rgba(0, 0, 0, 0.25)',
                margin: '0.5rem 0 1rem',
              }}
            >
              <div
                style={{
                  width: `${barPercent}%`,
                  height: '100%',
                  background: barColor,
                  transition: 'width 1s linear, background-color 0.3s',
                }}
              />
            </div>
            <h2>{questions[currentQ].q}</h2>
            <div className="options">
              {questions[currentQ].options.map((option) => (
                <button key={option} onClick={() => handleAnswer(option)}>
                  {option}
                </button>
              ))}
            </div>
          </div>
        );
      }

      default:
        return null;
    }
  };

  return (
    <div
      className="App"
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.25)',
        color: theme.textColor,
        borderRadius: '12px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
        padding: '2rem',
      }}
    >
      <h1>Trivia Rush</h1>
      {renderScreen()}
    </div>
  );
}

export default App;