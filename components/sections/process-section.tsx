"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const steps = [
  {
    number: "01",
    title: "Discovery",
    description: "We begin with an intimate consultation to understand your vision, style, and dreams.",
  },
  {
    number: "02",
    title: "Design",
    description: "Our team crafts a bespoke concept that brings your unique story to life with elegance.",
  },
  {
    number: "03",
    title: "Curation",
    description: "Every detail is meticulously selected—from venues to vendors—ensuring perfection.",
  },
  {
    number: "04",
    title: "Execution",
    description: "On your special day, we orchestrate every moment seamlessly, so you can simply enjoy.",
  },
]

export default function ProcessSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section id="process" ref={ref} className="py-24 lg:py-32 gradient-luxury relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <p className="text-primary text-sm font-medium tracking-[0.3em] uppercase mb-4">How We Work</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight text-balance">
            Your Journey With Us
          </h2>
          <p className="text-white/70 text-lg mt-6 leading-relaxed">
            A proven process designed to make your experience effortless and extraordinary
          </p>
        </motion.div>

        {/* Process Timeline */}
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative group"
              >
                {/* Card */}
                <div className="glass-dark p-8 lg:p-10 rounded-2xl space-y-6 hover:scale-105 transition-transform duration-300">
                  {/* Number */}
                  <div className="flex items-start gap-6">
                    <div className="font-serif text-5xl lg:text-6xl font-bold text-primary/30 group-hover:text-primary transition-colors">
                      {step.number}
                    </div>
                    <div className="flex-1 pt-2">
                      <h3 className="font-serif text-2xl lg:text-3xl font-bold text-white mb-3">{step.title}</h3>
                      <p className="text-white/70 text-base lg:text-lg leading-relaxed">{step.description}</p>
                    </div>
                  </div>

                  {/* Decorative line */}
                  <div className="h-px bg-gradient-to-r from-primary/50 to-transparent" />
                </div>

                {/* Connecting line for larger screens */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute -bottom-6 left-1/2 w-px h-12 bg-primary/20" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
