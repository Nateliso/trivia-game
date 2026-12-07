# 🎯 Trivia Rush

A fast-paced trivia game where players race against a 30-second timer to answer as many questions as possible. Pick a genre and a difficulty level, then see how many you can get right before time runs out!

## 🚀 Live Demo

https://nate-trivia.netlify.app

## 📸 Screenshots

 ### Start Screen
   ![Start Screen](./screenshots/start-screen.png)

### Genre and Difficulty Select
   ![Genre Select](./screenshots/genre-select.png)

### Gameplay
   ![Gameplay](./screenshots/gameplay.png)

 ### Results
   ![Results Screen](./screenshots/results.png)

## ✨ Features

- **Three Genres**: Science 🔬, History 📜 or Maths ➗
- **Three Difficulty Levels**: Student ✏️, Enthusiast 🤓 or Expert 🎓
- **30-Second Challenge**: One shared timer for the whole game, with a countdown bar that turns from green to red for the last 10 seconds
- **Live Trivia Questions**: Science and History questions come from a trivia API, so every game feels fresh
- **Generated Maths Questions**: Maths questions are created in code, from basic arithmetic to Pythagoras, so they never run out
- **Dynamic Theming**: Each genre changes the whole page background for an immersive experience
- **Personalized Experience**: Enter your name for customized gameplay
- **Score Tracking**: See how many questions you answered correctly
- **Special Win Condition**: Answer every question within 30 seconds for a legendary finish
- **Loading and Error Screens**: Handles slow connections, rate limits and failed requests, with a Try Again option
- **Responsive Design**: Works on phones, tablets and desktops
- **Smooth Animations**: Fade-in transitions and button effects for a polished experience

## 🛠️ Built With

- **React** - Frontend framework
- **Vite** - Build tool and dev server
- **CSS3** - Styling, gradients and animations
- **JavaScript (ES6+)** - Game logic and Maths question generator
- **[Open Trivia DB](https://opentdb.com)** - Science and History questions

## 🎮 How to Play

1. Enter your name on the welcome screen
2. Choose your difficulty: Student, Enthusiast or Expert
3. Select your genre (Science, History or Maths) to start
4. Read the "Get Ready" prompt
5. Answer as many questions as possible in 30 seconds. The clock doesn't reset between questions
6. Click any answer option to submit and move to the next question
7. Check your score, then play again or quit

## 💻 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/Nateliso/trivia-game.git
   cd trivia-game
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   Navigate to http://localhost:5173
   ```

No API key or environment file is needed.

## 📁 Project Structure

```
trivia-rush/
├── src/
│   ├── App.jsx            # Main game component and screens
│   ├── App.css            # Styling and responsive layout
│   ├── mathQuestions.js   # Maths question generator
│   └── main.jsx           # Entry point
├── public/
├── package.json
└── README.md
```

## 🎨 Game Mechanics

- **Screens**: The game moves through one screen at a time (name, genre and difficulty, loading, get ready, playing, results). A single `screen` state controls which one is showing
- **Timer**: 30 seconds, starting after a short "Get Ready" intro. It is one clock for the whole game, not one per question
- **Questions**: Science and History are fetched from Open Trivia DB (up to 50 per game, answers shuffled). Maths questions are generated for each game
- **Difficulty**: Student, Enthusiast and Expert map to the API's easy, medium and hard levels, and to easier or harder question types in Maths
- **Scoring**: +1 point for each correct answer
- **Win Condition**: Answer every question before time expires
- **Game Over**: Triggered when the timer reaches 0 or all questions are answered

## 🧮 Maths Questions

Maths questions are built by small functions in `src/mathQuestions.js`. Each one works out the right answer and a set of plausible wrong answers, such as forgetting the "half" in a triangle's area or ignoring the order of operations.

- **Student**: Basic arithmetic, times tables, simple equations, rectangle area, sides of shapes
- **Enthusiast**: Mixed operations, percentages, triangle area and angles, squares and square roots, volume
- **Expert**: Pythagoras, two-step equations, brackets and order of operations, polygon angles, powers

## 🌈 Genre Themes

Each genre sets a full-page gradient background, with light text for readability on all of them.

### Science Theme
- Deep blue to teal, like a night sky or a lab

### History Theme
- Warm brown to tan, like leather and old paper

### Maths Theme
- Dark chalkboard green

The name and genre screens use the original brown-to-teal gradient.

## 🔄 Before & After

Trivia Rush started as a two-genre game with questions stored in a JSON file. I came back to it later and rebuilt large parts of it.

| Version 1 | Version 2 |
|---|---|
| ![Genre select v1](./screenshots/v1/genre-select.png) | ![Genre select v2](./screenshots/genre-select.png) |
| ![Gameplay v1](./screenshots/v1/gameplay.png) | ![Gameplay v2](./screenshots/gameplay.png) |

### What changed
- **Questions:** from a hard-coded array questions (15 per genre) to the Open Trivia DB API, plus generated Maths questions
- **Genres:** Science and History became Science, History and Maths
- **Difficulty:** new Student, Enthusiast and Expert levels
- **Design:** per-genre full-page backgrounds, new buttons, a countdown bar, and a responsive layout
- **Code:** several separate true/false flags became a single `screen` state, and the timer bug that kept running after the game ended was fixed
- **Reliability:** loading and error screens for failed or rate-limited requests

The original version is tagged [`v1.0`](../../releases/tag/v1.0).

## 🔮 Future Enhancements

- [ ] Add more question categories (Geography, Sports, Entertainment)
- [x] Implement difficulty levels (Student, Enthusiast, Expert)
- [x] Integrate external trivia API for unlimited questions
- [ ] Add sound effects and background music
- [ ] Add multiplayer mode

## 👤 Author

**Your Name**
- GitHub: [@Nateliso](https://github.com/Nateliso)
- LinkedIn: [liso-mhlana](https://linkedin.com/in/liso-mhlana-dev)

## 🙏 Acknowledgments

- Science and History questions provided by the [Open Trivia Database](https://opentdb.com), used under the [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) license
- Inspired by classic trivia games and speed quiz formats

---

⭐ If you enjoyed this project, give it a star on GitHub!
