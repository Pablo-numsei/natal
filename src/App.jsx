import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import ChristmasScene from './components/ChristmasScene.jsx'
import Envelope from './components/Envelope.jsx'
import ScrollLetter from './components/ScrollLetter.jsx'
import './styles/christmas.css'
import './styles/letter.css'

export default function App() {
  const [opening, setOpening] = useState(false)
  const [opened, setOpened] = useState(false)

  const reveal = () => {
    if (opening || opened) return
    setOpening(true)
    window.setTimeout(() => {
      setOpened(true)
      setOpening(false)
    }, 1750)
  }

  const returnToCover = () => {
    setOpened(false)
    setOpening(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return <main className="christmas-experience">
    <div className="christmas-frame">
      <ChristmasScene />
      <header className="top-mark">
        <a className="brand-mark" href="#inicio"><span>✳</span> Uma correspondência <i>de Natal</i></a>
        <span className="top-date">24 · XII · MMXXVI</span>
        <span className="top-edition">Edição especial</span>
      </header>
      <AnimatePresence mode="wait">
        {!opened ? <motion.div key="cover" className={`cover-stage ${opening?'is-opening':''}`} exit={{opacity:0,scale:1.035,filter:'blur(8px)'}} transition={{duration:.65}}>
          <div className="hero-copy">
            <p className="hero-kicker">Uma pequena magia nesta noite</p>
            <h1>FELIZ <em>NATAL</em></h1>
            <p className="hero-description">Há presentes que não cabem em caixas.<br/>Este foi escrito especialmente para ti.</p>
          </div>
          <Envelope onOpen={reveal} isOpening={opening}/>
          <div className="cover-caption cover-caption-left"><span className="caption-rule"/>Uma lembrança<br/>feita à mão e com carinho</div>
          <div className="cover-caption cover-caption-right"><span className="caption-orbit">✧</span>Uma carta<br/>esperando por ti</div>
          <div className="cover-bottom"><span>Para Karina</span><span>Com amor, Pablo</span><span>24 / 12 / 2026</span></div>
        </motion.div> : <motion.section key="letter" className="letter-stage" initial={{opacity:0,y:30,scale:.97}} animate={{opacity:1,y:0,scale:1}} transition={{duration:.9,ease:[.2,.8,.2,1]}}>
          <div className="letter-globe-dock">
            <Envelope compact />
          </div>
          <p className="eyebrow letter-eyebrow">Uma mensagem guardada para ti</p>
          <ScrollLetter/>
          <p className="letter-afterword">Feliz Natal, minha amada.</p>
          <motion.button className="return-cover-button" type="button" onClick={returnToCover} whileHover={{y:-2}} whileTap={{scale:.98}}>
            <span aria-hidden="true">↶</span> Voltar à tela inicial
          </motion.button>
        </motion.section>}
      </AnimatePresence>
      <footer className="scene-footer">Que a magia desta noite te acompanhe <span>✦</span></footer>
    </div>
  </main>
}