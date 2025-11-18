import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import AnimatedBrain from './components/AnimatedBrain';
import BiasLibrary from './pages/BiasLibrary';
import Quiz from './pages/Quiz';
import LearnMore from './pages/LearnMore';
import StartJourney from './pages/StartJourney';

function Landing({ onModeToggle, dark }) {
  return (
    <main className={"landing " + (dark ? "dark" : "light")}>
      <div className="hero">
        <div className="hero-left">
          <h1 className="title">
            The Interactive
            <br />
            <span className="highlight">Cognitive Bias Explorer</span>
          </h1>
          <p className="subtitle">
            Explore, learn, and reflect on cognitive biases with interactive
            demos, quizzes, and AI-guided reflections.
          </p>

          <div className="cta-row">
            <Link className="btn primary" to="/explore">
              Start Exploring
            </Link>
            <Link className="btn" to="/start">
              Start Your Bias Journey
            </Link>
            <Link className="btn" to="/quiz">
              Take a Bias Test
            </Link>
            <Link className="btn ghost" to="/learn">
              Learn More
            </Link>
          </div>

          <div className="meta">
            <button className="mode-toggle" onClick={onModeToggle} aria-pressed={dark}>
              {dark ? "🌙 Dark" : "☀️ Light"}
            </button>
          </div>
        </div>

        <div className="hero-right">
          <AnimatedBrain />
        </div>
      </div>
    </main>
  );
}

function Placeholder({ title }) {
  return (
    <div style={{padding: '3rem'}}>
      <h2>{title}</h2>
      <p>Placeholder page — content coming soon.</p>
      <Link to="/">Back to Home</Link>
    </div>
  );
}
function App() {
  const [count, setCount] = useState(0)
  const [dark, setDark] = useState(false);
  const toggle = () => setDark((s) => !s);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing onModeToggle={toggle} dark={dark} />} />
  <Route path="/explore" element={<BiasLibrary />} />
  <Route path="/start" element={<StartJourney />} />
  <Route path="/quiz" element={<Quiz />} />
  <Route path="/learn" element={<LearnMore />} />
      </Routes>
    </Router>
  )
}

export default App
