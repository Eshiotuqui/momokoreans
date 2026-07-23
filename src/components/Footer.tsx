import { motion } from 'framer-motion'
import { Heart, ArrowUp } from 'lucide-react'

function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="relative py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🍜</span>
            <div>
              <span className="text-xl font-bold text-gradient">OMOMO</span>
              <p className="text-white/30 text-xs tracking-widest">COMIDA COREANA</p>
            </div>
          </div>

          <p className="text-white/30 text-sm flex items-center gap-1">
            Feito com <Heart size={14} className="text-primary" /> em SJC
          </p>

          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/omomorestaurante/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 glass rounded-full text-white/40 hover:text-primary transition-all hover:scale-110"
            >
              <InstagramIcon size={20} />
            </a>
            <motion.button
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="p-3 glass rounded-full text-white/40 hover:text-white transition-colors"
            >
              <ArrowUp size={20} />
            </motion.button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-white/20 text-xs">
            © {new Date().getFullYear()} Omomo Restaurante. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
