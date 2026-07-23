import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Flame } from 'lucide-react'
import AnimatedSection from './AnimatedSection'
import { menuCategories } from '../data/menu'

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState(0)
  const category = menuCategories[activeCategory]

  return (
    <section id="menu" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-darker via-dark/50 to-darker" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-12">
          <p className="text-accent text-sm font-medium tracking-[0.3em] uppercase mb-3">한국 음식 메뉴</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
            Nosso <span className="text-gradient">Cardápio</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Dos clássicos como Bibimbap e Bulgogui até o irresistível Frango Frito Coreano.
          </p>
        </AnimatedSection>

        {/* Category tabs */}
        <AnimatedSection delay={0.1} className="mb-10">
          <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide justify-start lg:justify-center">
            {menuCategories.map((cat, i) => (
              <button
                key={i}
                onClick={() => setActiveCategory(i)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  activeCategory === i
                    ? 'bg-primary text-white shadow-lg shadow-primary/30 scale-105'
                    : 'glass text-white/60 hover:text-white hover:bg-white/10'
                }`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.title}</span>
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Category header */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-center mb-8">
              <span className="text-4xl">{category.emoji}</span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2">
                {category.title}
              </h3>
              <p className="text-white/30 text-lg">{category.titleKr}</p>
            </div>

            {/* Menu items grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {category.items.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="group relative p-5 rounded-2xl glass hover:border-primary/20 transition-all duration-300 cursor-default"
                >
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative">
                    {/* Tags */}
                    <div className="flex items-center gap-2 mb-2">
                      {item.tag && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-accent/20 text-accent">
                          {item.tag}
                        </span>
                      )}
                      {item.spicy && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/20 text-primary flex items-center gap-0.5">
                          <Flame size={10} />
                          Apimentado
                        </span>
                      )}
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-white group-hover:text-primary transition-colors">
                          {item.name}
                        </h4>
                        {item.nameKr && (
                          <p className="text-white/25 text-xs mt-0.5">{item.nameKr}</p>
                        )}
                      </div>
                      <div className="flex items-baseline gap-0.5 shrink-0">
                        <span className="text-[10px] text-white/30">R$</span>
                        <span className="text-xl font-bold text-gradient">{item.price}</span>
                      </div>
                    </div>

                    <p className="text-white/40 text-sm mt-2 leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
