import { motion } from 'motion/react'

export default function Envelope({ onOpen }) {
  return (
    <motion.section
      className="intro-panel"
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.2, 0.7, 0.2, 1] }}
      aria-labelledby="intro-title"
    >
      <p className="eyebrow">Uma correspondência de Natal</p>
      <h1 id="intro-title">Para minha amada</h1>
      <p className="intro-dedication">Uma mensagem atravessando a distância, escrita especialmente para ti.</p>

      <button className="envelope-button" type="button" onClick={onOpen} aria-label="Romper o lacre e abrir a carta">
        <span className="envelope" aria-hidden="true">
          <span className="envelope-paper" />
          <span className="envelope-back" />
          <span className="envelope-flap" />
          <span className="envelope-front" />
          <span className="wax-seal">
            <span className="wax-monogram">P</span>
          </span>
        </span>
        <span className="open-instruction">Romper o lacre para abrir</span>
      </button>
      <p className="intro-footnote">Escrita sob a luz de uma noite de inverno</p>
    </motion.section>
  )
}