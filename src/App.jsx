import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import ChristmasScene from './components/ChristmasScene.jsx'
import Envelope from './components/Envelope.jsx'
import ScrollLetter from './components/ScrollLetter.jsx'
import './styles/christmas.css'
import './styles/letter.css'

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main className="christmas-experience">
      <ChristmasScene />

      <header className="top-mark">
        <span className="top-mark-line" />
        <span>Uma noite para guardar</span>
        <span className="top-mark-line" />
      </header>

      <div className={`experience-content ${isOpen ? 'is-open' : ''}`}>
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <Envelope key="envelope" onOpen={() => setIsOpen(true)} />
          ) : (
            <motion.div
              key="letter"
              className="letter-stage"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75 }}
            >
              <p className="eyebrow letter-eyebrow">Uma mensagem guardada para ti</p>
              <ScrollLetter />
              <p className="letter-afterword">Feliz Natal, meu amor.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <footer className="scene-footer">
        <span>Com carinho, de um coração ao outro</span>
      </footer>
    </main>
  )
}