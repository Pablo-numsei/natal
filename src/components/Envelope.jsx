import { motion } from 'motion/react'

export default function Envelope({ onOpen, isOpening = false, compact = false }) {
  return <motion.section className={`globe-composition ${isOpening?'globe-opening':''} ${compact?'globe-compact':''}`}
    initial={compact ? false : {opacity:0,y:30,scale:.94}}
    animate={{opacity:1,y:0,scale:1}}
    transition={{delay:compact?0:.18,duration:1.1,ease:[.2,.8,.2,1]}}
    aria-label="Globo de neve de Natal">
    <div className="globe-halo"/>
    <div className="globe" aria-hidden="true">
      <div className="globe-scene">
        <span className="globe-moon"/>
        <div className="mini-tree tree-back"><i/><i/><i/><b/></div>
        <div className="mini-tree tree-front"><i/><i/><i/><b/></div>
        <div className="mini-cottage"><i className="cottage-roof"/><i className="cottage-body"/><i className="cottage-window window-a"/><i className="cottage-window window-b"/><i className="cottage-door"/></div>
        <span className="globe-star star-a">✦</span><span className="globe-star star-b">✧</span><span className="globe-star star-c">✦</span>
        <div className="globe-ground"/>
        <div className="globe-particles">{Array.from({length:12},(_,i)=><i key={i}/>)}</div>
      </div>
      <div className="globe-reflection reflection-one"/><div className="globe-reflection reflection-two"/><div className="glass-shine"/>
      <div className="globe-snow"/>
    </div>
    <div className="globe-base"><span/></div>
    {!compact && <>
      <motion.button className="open-letter-button" onClick={onOpen} disabled={isOpening} type="button" whileHover={!isOpening?{scale:1.045}:{}} whileTap={!isOpening?{scale:.97}:{}}>
        <span className="open-button-icon">{isOpening?'✦':'↗'}</span>{isOpening?'A magia está começando':'Abrir minha carta'}
      </motion.button>
      <p className="globe-hint">{isOpening?'Uma mensagem está a caminho...':'Toque para revelar a surpresa'}</p>
    </>}
  </motion.section>
}