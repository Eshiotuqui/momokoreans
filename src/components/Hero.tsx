import { motion } from 'framer-motion'
import { ChevronDown, Flame, Star, Clock } from 'lucide-react'

const floatingEmojis = ['🍜', '🥢', '🔥', '🌶️', '🍗', '🥩', '🍚', '🧋']

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-mesh">
      {/* Floating emojis background */}
      <div className="absolute inset-0 pointer-events-none">
        {floatingEmojis.map((emoji, i) => (
          <motion.span
            key={i}
            className="absolute text-3xl sm:text-5xl opacity-10"
            style={{
              left: `${10 + i * 12}%`,
              top: `${15 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.3,
              ease: 'easeInOut',
            }}
          >
            {emoji}
          </motion.span>
        ))}
      </div>

      {/* Radial gradient orbs */}
      <div className="absolute top-1/4 -left-32 w-64 h-64 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-accent/15 rounded-full blur-[120px] animate-pulse" />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Korean characters spinning ring */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-40 h-40 sm:w-52 sm:h-52 mb-8"
        >
          <div className="absolute inset-0 rounded-full animate-spin-slow">
            {'오모모레스토랑한국음식맛있는'.split('').map((char, i, arr) => (
              <span
                key={i}
                className="absolute left-1/2 top-0 text-white/20 text-sm font-bold origin-[0_80px] sm:origin-[0_104px]"
                style={{ transform: `rotate(${(360 / arr.length) * i}deg)` }}
              >
                {char}
              </span>
            ))}
          </div>
          <div className="absolute inset-4 sm:inset-6 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center animate-pulse-glow">
            <span className="text-5xl sm:text-7xl">🍜</span>
          </div>
        </motion.div>

        {/* Steam effects */}
        <div className="absolute top-[15%] left-1/2 -translate-x-1/2 pointer-events-none">
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className="absolute w-3 h-8 bg-white/10 rounded-full animate-steam"
              style={{
                left: `${-10 + i * 10}px`,
                animationDelay: `${i * 0.8}s`,
              }}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="text-accent font-medium tracking-[0.3em] uppercase text-xs sm:text-sm mb-4">
            🇰🇷 Restaurante Temático Coreano
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold leading-tight"
        >
          <span className="text-white">Sabores da</span>
          <br />
          <span className="text-gradient">Coreia</span>
          <span className="text-white"> em SJC</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-white/60 text-base sm:text-lg lg:text-xl max-w-2xl mx-auto mt-6 leading-relaxed"
        >
          Especialidades em culinária coreana e pratos quentes orientais.
          Uma experiência gastronômica autêntica no coração de São José dos Campos.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          <a
            href="#menu"
            className="group relative px-8 py-4 bg-primary hover:bg-primary-dark text-white font-bold rounded-full text-lg transition-all hover:scale-105 active:scale-95 overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Flame size={20} />
              Ver Cardápio
            </span>
            <div className="absolute inset-0 animate-shimmer" />
          </a>

          <a
            href="https://www.instagram.com/omomorestaurante/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 glass text-white/80 hover:text-white font-semibold rounded-full text-lg transition-all hover:scale-105 active:scale-95"
          >
            📸 Siga no Instagram
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 mt-14"
        >
          {[
            { icon: <Star size={18} />, value: '4.710+', label: 'Seguidores' },
            { icon: <Flame size={18} />, value: '50+', label: 'Pratos' },
            { icon: <Clock size={18} />, value: 'Ter-Dom', label: 'Funcionamento' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="flex items-center justify-center gap-1.5 text-accent mb-1">
                {stat.icon}
                <span className="text-2xl font-bold text-white">{stat.value}</span>
              </div>
              <p className="text-xs text-white/40 uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 hover:text-white/60 transition-colors"
      >
        <span className="text-xs tracking-widest uppercase">Explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.a>
    </section>
  )
}
