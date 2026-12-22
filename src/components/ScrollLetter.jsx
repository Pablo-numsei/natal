import { motion } from 'motion/react'

const paragraphs = [
  'Que estas palavras te encontrem em paz nesta noite de Natal. Se eu pudesse transformar meus pensamentos em algo que atravessasse qualquer distância, escolheria uma carta — feita com calma, guardada com carinho e enviada diretamente ao teu coração.',
  'Neste ano, entre tantos dias e acontecimentos, houve algo que tornou minha caminhada diferente: ter você fazendo parte dela. Mesmo quando os quilômetros se colocam entre nós, continuo encontrando valor nas conversas, nos pequenos gestos e na escolha diária de permanecer ao teu lado.',
  'Não posso prometer que todos os caminhos serão simples, nem que o tempo apressará os nossos encontros. Posso, porém, dizer que desejo continuar construindo nossa história com sinceridade, cuidado e respeito — um dia de cada vez.',
  'Que este Natal seja um lembrete de que algumas presenças não dependem da proximidade para serem importantes. E que os próximos capítulos nos tragam oportunidades de transformar planos em lembranças vividas lado a lado.',
]

export default function ScrollLetter() {
  return (
    <motion.article
      className="scroll-letter"
      initial={{ opacity: 0, height: 0, y: -18 }}
      animate={{ opacity: 1, height: 'auto', y: 0 }}
      transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
      aria-labelledby="letter-title"
    >
      <div className="scroll-roller scroll-roller-top" aria-hidden="true" />
      <div className="parchment">
        <div className="parchment-border">
          <div className="letter-ornament" aria-hidden="true">✦</div>
          <p className="letter-date">Na noite de Natal</p>
          <h2 id="letter-title">À minha querida Karina,</h2>
          <div className="letter-body">
            {paragraphs.map((paragraph, index) => (
              <motion.p
                key={paragraph}
                initial={{ opacity: 0, y: 9 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65 + index * 0.38, duration: 0.7 }}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
          <p className="letter-closing">Com todo o meu carinho,</p>
          <motion.p
            className="letter-signature"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.25, duration: 1.1 }}
          >
            Pablo
          </motion.p>
          <div className="letter-ornament letter-ornament-bottom" aria-hidden="true">❦</div>
        </div>
      </div>
      <div className="scroll-roller scroll-roller-bottom" aria-hidden="true" />
    </motion.article>
  )
}