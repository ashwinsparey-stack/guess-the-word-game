import React, { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { QrCode, RotateCcw, Trophy } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import './styles.css'

type Difficulty = 'easy' | 'medium' | 'hard'

type Puzzle = {
  answer: string
  clue: string
  image: string
}

const puzzles: Record<Difficulty, Puzzle[]> = {
  easy: [
    { answer: 'apple', clue: 'A crisp fruit often packed in lunch boxes.', image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?auto=format&fit=crop&w=900&q=80' },
    { answer: 'train', clue: 'It follows tracks and carries passengers.', image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=900&q=80' },
    { answer: 'beach', clue: 'Sand, waves, and salty air meet here.', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80' },
  ],
  medium: [
    { answer: 'compass', clue: 'A pocket tool that helps you find north.', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80' },
    { answer: 'lantern', clue: 'Portable light for camping after dark.', image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=900&q=80' },
    { answer: 'violin', clue: 'A bowed instrument with four strings.', image: 'https://images.unsplash.com/photo-1465821185615-20b3c2fbf41b?auto=format&fit=crop&w=900&q=80' },
  ],
  hard: [
    { answer: 'kaleidoscope', clue: 'A tube that turns reflected fragments into changing patterns.', image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=900&q=80' },
    { answer: 'metronome', clue: 'A musician uses it to keep a steady tempo.', image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=900&q=80' },
    { answer: 'terrarium', clue: 'A tiny glass garden with its own atmosphere.', image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=80' },
  ],
}

const difficultyLabels: Record<Difficulty, string> = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
}

function getInitialDifficulty(): Difficulty {
  const hash = new URLSearchParams(window.location.hash.replace(/^#/, ''))
  const requested = hash.get('difficulty')
  return requested === 'medium' || requested === 'hard' ? requested : 'easy'
}

function App() {
  const [difficulty, setDifficulty] = useState<Difficulty>(getInitialDifficulty)
  const [round, setRound] = useState(0)
  const [guess, setGuess] = useState('')
  const [revealed, setRevealed] = useState(false)
  const [solved, setSolved] = useState(0)

  const puzzle = puzzles[difficulty][round]
  const qrBase = `${window.location.origin}${window.location.pathname}`

  const feedback = useMemo(() => {
    if (!guess.trim()) return ''
    return guess.trim().toLowerCase() === puzzle.answer ? 'Correct' : 'Keep trying'
  }, [guess, puzzle.answer])

  function chooseDifficulty(nextDifficulty: Difficulty) {
    window.location.hash = `difficulty=${nextDifficulty}`
    setDifficulty(nextDifficulty)
    setRound(0)
    setGuess('')
    setRevealed(false)
    setSolved(0)
  }

  function submitGuess(event: React.FormEvent) {
    event.preventDefault()
    if (guess.trim().toLowerCase() === puzzle.answer) {
      setRevealed(true)
      setSolved((score) => score + 1)
    }
  }

  function nextPuzzle() {
    setRound((current) => (current + 1) % puzzles[difficulty].length)
    setGuess('')
    setRevealed(false)
  }

  return (
    <main className="app-shell">
      <section className="game-board" aria-label="Guess the word game">
        <div className="game-copy">
          <p className="kicker">Live event word challenge</p>
          <h1>Guess the word from the clue.</h1>
          <p className="intro">Pick a difficulty, study the image, and enter the hidden word before the answer is revealed.</p>

          <div className="difficulty-tabs" aria-label="Difficulty">
            {(Object.keys(puzzles) as Difficulty[]).map((level) => (
              <button
                className={level === difficulty ? 'active' : ''}
                key={level}
                onClick={() => chooseDifficulty(level)}
                type="button"
              >
                {difficultyLabels[level]}
              </button>
            ))}
          </div>

          <form className="guess-form" onSubmit={submitGuess}>
            <label htmlFor="guess">Your answer</label>
            <div className="answer-row">
              <input
                autoComplete="off"
                id="guess"
                onChange={(event) => setGuess(event.target.value)}
                placeholder={`${puzzle.answer.length} letters`}
                value={guess}
              />
              <button type="submit">Check</button>
            </div>
            <p className={feedback === 'Correct' ? 'feedback success' : 'feedback'}>{feedback || ' '}</p>
          </form>

          <div className="actions">
            <button onClick={() => setRevealed(true)} type="button">Reveal answer</button>
            <button onClick={nextPuzzle} type="button">
              <RotateCcw size={18} aria-hidden="true" />
              Next clue
            </button>
          </div>
        </div>

        <div className="clue-panel">
          <img src={puzzle.image} alt="" />
          <div className="clue-card">
            <span>Clue {round + 1} of {puzzles[difficulty].length}</span>
            <h2>{puzzle.clue}</h2>
            <p className={revealed ? 'answer revealed' : 'answer'}>{revealed ? puzzle.answer : '_ '.repeat(puzzle.answer.length)}</p>
          </div>
        </div>
      </section>

      <section className="qr-strip" aria-label="Printable difficulty QR codes">
        <div>
          <QrCode aria-hidden="true" />
          <h2>QR codes for printing</h2>
          <p>Each code opens this game at a fixed difficulty level.</p>
        </div>
        {(Object.keys(puzzles) as Difficulty[]).map((level) => (
          <article className="qr-card" key={level}>
            <QRCodeSVG value={`${qrBase}#difficulty=${level}`} size={92} />
            <strong>{difficultyLabels[level]}</strong>
          </article>
        ))}
        <div className="score">
          <Trophy aria-hidden="true" />
          <span>{solved} solved</span>
        </div>
      </section>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
