import { useState } from 'react'

const TOTAL_PAIRS = 10
const STARTING_LIVES = 10

function createDeck() {
  const cards = Array.from({ length: TOTAL_PAIRS }, (_, index) => index + 1)
    .flatMap((number) => [
      { id: `${number}-a`, number },
      { id: `${number}-b`, number },
    ])

  for (let index = cards.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
    ;[cards[index], cards[randomIndex]] = [cards[randomIndex], cards[index]]
  }

  return cards
}

export default function App() {
  const [deck, setDeck] = useState(createDeck)
  const [selected, setSelected] = useState([])
  const [matched, setMatched] = useState([])
  const [lives, setLives] = useState(STARTING_LIVES)
  const [unmatchedPair, setUnmatchedPair] = useState(false)

  const matchCount = matched.length / 2
  const hasWon = matchCount === TOTAL_PAIRS
  const hasLost = lives === 0 && !hasWon
  const gameOver = hasWon || hasLost

  function chooseCard(card) {
    if (gameOver || matched.includes(card.id) || selected.includes(card.id)) return

    // A wrong pair stays visible until the player's next card click.
    if (unmatchedPair) {
      setSelected([card.id])
      setUnmatchedPair(false)
      return
    }

    if (selected.length === 0) {
      setSelected([card.id])
      return
    }

    const firstCard = deck.find((item) => item.id === selected[0])
    const nextSelected = [selected[0], card.id]
    setSelected(nextSelected)

    if (firstCard.number === card.number) {
      setMatched((current) => [...current, ...nextSelected])
      setSelected([])
    } else {
      setLives((current) => Math.max(0, current - 1))
      setUnmatchedPair(true)
    }
  }

  function restartGame() {
    setDeck(createDeck())
    setSelected([])
    setMatched([])
    setLives(STARTING_LIVES)
    setUnmatchedPair(false)
  }

  return (
    <main className="page-shell">
      <section className="game" aria-labelledby="game-title">
        <header className="game-header">
          <div>
            <p className="eyebrow">Number pairs · 1–10</p>
            <h1 id="game-title">Memory Match</h1>
            <p className="instructions">
              Flip two cards and find every pair before your lives run out.
            </p>
          </div>
          <button className="restart restart-top" type="button" onClick={restartGame}>
            New game
          </button>
        </header>

        <div className="scoreboard" aria-label="Game score">
          <div className="score score-matches">
            <span className="score-label">Matches</span>
            <strong>{matchCount}<small> / {TOTAL_PAIRS}</small></strong>
          </div>
          <div className="progress" aria-hidden="true">
            <span style={{ width: `${matchCount * 10}%` }} />
          </div>
          <div className="score score-lives">
            <span className="score-label">Lives</span>
            <strong>{lives}<small> / {STARTING_LIVES}</small></strong>
          </div>
        </div>

        <div className="board" aria-label="Memory cards">
          {deck.map((card, index) => {
            const isVisible = selected.includes(card.id) || matched.includes(card.id)
            const isMatched = matched.includes(card.id)

            return (
              <button
                className={`card${isVisible ? ' is-flipped' : ''}${isMatched ? ' is-matched' : ''}`}
                type="button"
                key={card.id}
                onClick={() => chooseCard(card)}
                disabled={gameOver || isMatched}
                aria-label={isVisible ? `Card ${index + 1}: number ${card.number}` : `Hidden card ${index + 1}`}
                aria-pressed={isVisible}
              >
                <span className="card-inner">
                  <span className="card-face card-back" aria-hidden="true">
                    <span>✦</span>
                  </span>
                  <span className="card-face card-front">{card.number}</span>
                </span>
              </button>
            )
          })}
        </div>

        <p className="status" role="status" aria-live="polite">
          {hasWon && 'You found every pair — you win!'}
          {hasLost && 'No lives left — better luck next game!'}
          {!gameOver && unmatchedPair && 'Not a match. Choose another card to continue.'}
          {!gameOver && !unmatchedPair && selected.length === 1 && 'Now choose a second card.'}
          {!gameOver && !unmatchedPair && selected.length === 0 && 'Choose a card to begin.'}
        </p>

        {gameOver && (
          <div className="result" role="dialog" aria-label="Game result">
            <span className="result-icon">{hasWon ? '★' : '↻'}</span>
            <h2>{hasWon ? 'Brilliant memory!' : 'So close!'}</h2>
            <p>{hasWon ? 'You matched all 10 pairs.' : `You found ${matchCount} of 10 pairs.`}</p>
            <button className="restart" type="button" onClick={restartGame}>Play again</button>
          </div>
        )}
      </section>
    </main>
  )
}
