import { useEffect, useState } from 'react'
import cryingBoy from './assets/crying-boy.svg'
import './App.css'

function App() {
  const [answer, setAnswer] = useState('')
  const [noClicks, setNoClicks] = useState(0)
  const [showNoNotice, setShowNoNotice] = useState(false)

  useEffect(() => {
    if (!showNoNotice) return undefined
    const timer = setTimeout(() => {
      setShowNoNotice(false)
    }, 4500)
    return () => clearTimeout(timer)
  }, [showNoNotice])

  return (
    <div className={`page ${answer === 'yes' ? 'page-yes' : ''}`}>
      <div className={`card ${answer === 'yes' ? 'card-yes' : ''}`}>
        <div className="hearts" aria-hidden="true">
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
        </div>
        <h1>З Днем святого Валентина!</h1>
        <p className="subtitle">Опитування: чи любиш ти мене?</p>

        <div className="stage">
          <button
            className="btn yes"
            type="button"
            onClick={() => {
              setAnswer('yes')
              setShowNoNotice(false)
              setNoClicks(0)
            }}
          >
            Так
          </button>

          <button
            className="btn no"
            type="button"
            onClick={() => {
              setAnswer('')
              setNoClicks((prev) => prev + 1)
              setShowNoNotice(true)
            }}
          >
            Ні
          </button>
        </div>
        <p className="counter">Лічильник розбитого серця: {noClicks}</p>

        {answer === 'yes' && (
          <div className="result result-yes">
            <div className="postcard" aria-hidden="true">
              <div className="postcard-message">Ти моє серденько</div>
            </div>
            <div className="hearts-burst" aria-hidden="true">
              <span>❤</span>
              <span>❤</span>
              <span>❤</span>
              <span>❤</span>
              <span>❤</span>
              <span>❤</span>
            </div>
            <p>І я тебе дуже сильно люблю 💕</p>
          </div>
        )}

        {showNoNotice && (
          <div className="notice-overlay" role="dialog" aria-live="polite">
            <div className="result result-no notice">
              <button
                className="notice-close"
                type="button"
                onClick={() => setShowNoNotice(false)}
                aria-label="Закрити повідомлення"
              >
                ✕
              </button>
              <p>Погане рішення... 💔</p>
              <p>Це розбило мені серце.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
