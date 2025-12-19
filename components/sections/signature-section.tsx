"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Sparkles } from "lucide-react"

const experiences = [
  {
    title: "The Royal Collection",
    subtitle: "Palace-Inspired Celebrations",
    image: "/luxury-palace-wedding-gold-chandeliers.jpg",
    price: "",
  },
  {
    title: "The Garden Affair",
    subtitle: "Botanical Romance",
    image: "/luxury-garden-wedding-flowers-elegant.jpg",
    price: "",
  },
  {
    title: "The Urban Chic",
    subtitle: "Metropolitan Sophistication",
    image: "/modern-rooftop-wedding-cityscape-luxury.jpg",
    price: "",
  },
]

export default function SignatureSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-muted relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-accent/10 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Number.POSITIVE_INFINITY,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            >
              <Sparkles className="text-accent w-4 h-4" />
            </motion.div>
            <p className="text-accent text-sm font-medium tracking-[0.3em] uppercase">Curated Excellence</p>
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear", delay: 1.5 }}
            >
              <Sparkles className="text-accent w-4 h-4" />
            </motion.div>
          </motion.div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
            Signature Experiences
          </h2>
          <p className="text-muted-foreground text-lg mt-6 leading-relaxed">
            Each package is a masterpiece, thoughtfully designed to create memories that transcend time
          </p>
        </motion.div>

        {/* Experiences Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {experiences.map((experience, index) => (
            <motion.div
              key={experience.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -12, transition: { duration: 0.3 } }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-[500px] overflow-hidden">
                <motion.img
                  animate={hoveredIndex === index ? { scale: 1.1 } : { scale: 1 }}
                  transition={{ duration: 0.6 }}
                  src={experience.image || "/placeholder.svg"}
                  alt={experience.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 space-y-3">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={hoveredIndex === index ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-primary text-xs font-medium tracking-widest uppercase"
                >
                  {experience.subtitle}
                </motion.div>
                <motion.h3
                  initial={{ opacity: 0, y: 10 }}
                  animate={hoveredIndex === index ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                  className="font-serif text-2xl lg:text-3xl font-bold text-white leading-tight"
                >
                  {experience.title}
                </motion.h3>
                <div className="flex items-center justify-between pt-2">
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={hoveredIndex === index ? { opacity: 1, x: 0 } : { opacity: 0.7, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-white/70 text-sm font-medium"
                  >
                    {experience.price}
                  </motion.span>
                  <motion.div
                    animate={hoveredIndex === index ? { scale: 1.1, rotate: 0 } : { scale: 1, rotate: -45 }}
                    transition={{ duration: 0.3 }}
                    className="w-10 h-10 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-primary"
                  >
                    <motion.svg
                      className="w-5 h-5 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      animate={hoveredIndex === index ? { x: 2 } : { x: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </motion.svg>
                  </motion.div>
                </div>
              </div>

              {/* Hover overlay */}
              <motion.div
                animate={hoveredIndex === index ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 bg-primary/10 pointer-events-none"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
