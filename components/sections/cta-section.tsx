"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export default function CTASection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section id="contact" ref={ref} className="relative py-32 lg:py-40 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/placeholder.svg?height=800&width=1920"
          alt="Contact background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60" />
      </div>

      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-primary/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center space-y-10"
        >
          <div className="space-y-6">
            <p className="text-primary text-sm font-medium tracking-[0.3em] uppercase">Let's Begin</p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-tight text-balance">
              Let's Create Something
              <span className="text-gradient-primary block mt-2">Unforgettable</span>
            </h2>
            <p className="text-white/80 text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed text-pretty">
              Your dream celebration awaits. Share your vision with us, and we'll transform it into an extraordinary
              reality.
            </p>
          </div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="pt-12 space-y-6"
          >
            <div className="text-white/60 text-sm tracking-widest uppercase">Reach us directly</div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-lg text-white">
              <a
                href="mailto:hello@lumiereevents.com"
                className="hover:text-primary transition-colors hover:scale-105 transform duration-300"
              >
                +91 8058137090
              </a>
              <span className="hidden sm:block text-white/30">•</span>
              <a
                href="tel:+1234567890"
                className="hover:text-primary transition-colors hover:scale-105 transform duration-300"
              >
                Mukesh Kumar
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
