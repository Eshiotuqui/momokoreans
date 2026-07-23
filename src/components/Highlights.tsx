import { motion } from 'framer-motion'
import AnimatedSection from './AnimatedSection'
import { drinks } from '../data/menu'

const highlightDishes = [
  {
    name: 'Frango Frito Coreano',
    nameKr: '치킨',
    emoji: '🍗',
    description: 'Pedaços suculentos de frango fritos na hora, com crocância marcante. Harmoniza perfeitamente com cerveja ou soju.',
    price: 'a partir de R$ 49',
    gradient: 'from-orange-500/20 to-red-500/20',
  },
  {
    name: 'Churrasco Coreano',
    nameKr: '고기구이',
    emoji: '🥩',
    description: 'Fatias de peito de boi e pancetta grelhadas na mesa ao estilo tradicional. Servido com alface para trouxinhas.',
    price: 'R$ 189 (2 pessoas)',
    gradient: 'from-amber-500/20 to-orange-500/20',
  },
  {
    name: 'Dolsot Bibimbap',
    nameKr: '돌솥 비빔밥',
    emoji: '🍚',
    description: 'Na panela de pedra quente, formando uma crostinha crocante irresistível no fundo. O clássico dos clássicos.',
    price: 'R$ 70',
    gradient: 'from-emerald-500/20 to-teal-500/20',
  },
]

export default function Highlights() {
  return (
    <section id="highlights" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-mesh opacity-30" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <p className="text-accent text-sm font-medium tracking-[0.3em] uppercase mb-3">Imperdíveis</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
            Pratos <span className="text-gradient">Destaque</span>
          </h2>
        </AnimatedSection>

        {/* Highlight cards */}
        <div className="grid lg:grid-cols-3 gap-6 mb-20">
          {highlightDishes.map((dish, i) => (
            <AnimatedSection key={i} delay={i * 0.15}>
              <motion.div
                whileHover={{ y: -10, scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="relative group h-full"
              >
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${dish.gradient} opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500`} />
                <div className="relative glass rounded-3xl p-8 h-full flex flex-col hover:border-primary/20 transition-colors">
                  <motion.span
                    className="text-6xl mb-6 block"
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
                  >
                    {dish.emoji}
                  </motion.span>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-1">{dish.name}</h3>
                    <p className="text-white/25 text-sm mb-3">{dish.nameKr}</p>
                    <p className="text-white/50 leading-relaxed mb-4">{dish.description}</p>
                  </div>
                  <div className="pt-4 border-t border-white/5">
                    <span className="text-lg font-bold text-gradient">{dish.price}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* Drinks section */}
        <AnimatedSection className="text-center mb-10">
          <h3 className="font-display text-3xl sm:text-4xl font-bold text-white">
            🍹 Drinks <span className="text-gradient">Especiais</span>
          </h3>
          <p className="text-white/40 mt-2">Coquetéis exclusivos com toque coreano</p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {drinks.map((drink, i) => (
            <AnimatedSection key={i} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6, scale: 1.05 }}
                className="glass rounded-2xl p-5 text-center hover:border-accent/20 transition-all"
              >
                <span className="text-3xl block mb-3">🍸</span>
                <h4 className="font-bold text-white text-sm">{drink.name}</h4>
                <p className="text-white/30 text-xs mt-1 mb-3">{drink.description}</p>
                <span className="text-lg font-bold text-gradient">R$ {drink.price}</span>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
