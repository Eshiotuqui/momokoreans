import { motion } from 'framer-motion'
import { Utensils, Heart, Sparkles } from 'lucide-react'
import AnimatedSection from './AnimatedSection'

const features = [
  {
    icon: <Utensils className="text-primary" size={28} />,
    title: 'Autenticidade',
    titleKr: '정통',
    description: 'Receitas tradicionais coreanas preparadas com ingredientes importados e técnicas ancestrais.',
  },
  {
    icon: <Heart className="text-accent" size={28} />,
    title: 'Com Amor',
    titleKr: '사랑',
    description: 'Cada prato é feito com dedicação, trazendo o calor e o sabor da Coreia para a sua mesa.',
  },
  {
    icon: <Sparkles className="text-gold" size={28} />,
    title: 'Experiência',
    titleKr: '경험',
    description: 'Ambiente temático imersivo com decoração coreana, música K-Pop e atendimento especial.',
  },
]

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-mesh opacity-50" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <p className="text-accent text-sm font-medium tracking-[0.3em] uppercase mb-3">Nossa História</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Mais que comida,<br />
            <span className="text-gradient">uma experiência</span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            O Omomo traz a essência da gastronomia coreana para São José dos Campos.
            Cada detalhe foi pensado para transportar você diretamente para as ruas de Seul.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <AnimatedSection key={i} delay={i * 0.15}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="group relative p-8 rounded-3xl glass hover:border-primary/30 transition-all duration-300 h-full"
              >
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-5 group-hover:bg-white/10 transition-colors">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{feature.title}</h3>
                  <p className="text-white/30 text-sm mb-3 font-medium">{feature.titleKr}</p>
                  <p className="text-white/50 leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>

        {/* Mini degustação banner */}
        <AnimatedSection delay={0.3} className="mt-16">
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="relative overflow-hidden rounded-3xl glass p-8 sm:p-12 text-center"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 animate-shimmer" />
            <div className="relative">
              <span className="text-5xl mb-4 block">🍱</span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
                Mini Degustação do Dia
              </h3>
              <p className="text-white/50 mb-4">3 mini porções + 2 banchans — Quarta a Sexta</p>
              <div className="inline-flex items-baseline gap-1">
                <span className="text-sm text-white/40">R$</span>
                <span className="text-4xl font-bold text-gradient">79</span>
              </div>
            </div>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  )
}
