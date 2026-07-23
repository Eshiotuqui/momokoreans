import { motion } from 'framer-motion'
import { MapPin, Clock, Phone } from 'lucide-react'

function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  )
}
import AnimatedSection from './AnimatedSection'

const info = [
  {
    icon: <MapPin className="text-primary" size={24} />,
    title: 'Endereço',
    lines: ['Av. Andrômeda, 2159', 'Jd. Satélite — São José dos Campos, SP'],
  },
  {
    icon: <Clock className="text-accent" size={24} />,
    title: 'Horários',
    lines: ['Terça a Domingo', '18h às 23h'],
  },
  {
    icon: <Phone className="text-gold" size={24} />,
    title: 'Contato',
    lines: ['Instagram: @omomorestaurante', 'Reservas pelo Direct'],
  },
]

export default function Location() {
  return (
    <section id="location" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-darker via-dark/30 to-darker" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <p className="text-accent text-sm font-medium tracking-[0.3em] uppercase mb-3">Visite-nos</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
            Como <span className="text-gradient">Chegar</span>
          </h2>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Map embed */}
          <AnimatedSection>
            <div className="rounded-3xl overflow-hidden glass h-80 lg:h-full min-h-[320px]">
              <iframe
                title="Localização Omomo Restaurante"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3667.6!2d-45.8876!3d-23.2127!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDEyJzQ1LjciUyA0NcKwNTMnMTUuNCJX!5e0!3m2!1spt-BR!2sbr!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) saturate(0.5)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </AnimatedSection>

          {/* Info cards */}
          <div className="flex flex-col gap-4">
            {info.map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <motion.div
                  whileHover={{ x: 8, scale: 1.01 }}
                  className="glass rounded-2xl p-6 flex items-start gap-4 hover:border-primary/20 transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1">{item.title}</h3>
                    {item.lines.map((line, j) => (
                      <p key={j} className="text-white/50 text-sm">{line}</p>
                    ))}
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}

            {/* CTA buttons */}
            <AnimatedSection delay={0.3}>
              <div className="flex flex-col sm:flex-row gap-3 mt-2">
                <a
                  href="https://maps.google.com/?q=Av.+Andrômeda,+2159+-+Jd.+Satélite,+São+José+dos+Campos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-4 bg-primary hover:bg-primary-dark text-white font-bold rounded-2xl transition-all hover:scale-105 active:scale-95"
                >
                  <MapPin size={18} />
                  Abrir no Maps
                </a>
                <a
                  href="https://www.instagram.com/omomorestaurante/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-4 glass text-white/80 hover:text-white font-bold rounded-2xl transition-all hover:scale-105 active:scale-95"
                >
                  <InstagramIcon size={18} />
                  @omomorestaurante
                </a>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  )
}
