"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "Diligent Events transformed our wedding into an ethereal experience beyond our wildest dreams. Every detail was perfection.",
    author: "Ritika & Suresh",
    role: "Wedding, 2024",
    image: "/elegant-wedding-portrait.png",
  },
  {
    quote:
      "From concept to execution, their team demonstrated unparalleled creativity and professionalism. Our destination wedding was flawless.",
    author: "Priya & Arjun",
    role: "Destination Wedding, 2023",
    image: "/indian-couple-wedding-portrait.jpg",
  },
  {
    quote: "They don't just plan events; they create magic. Our anniversary celebration was the talk of the season.",
    author: "Yash & Khushi",
    role: "Anniversary Gala, Monaco 2024",
    image: "/destination-wedding-beach-sunset.jpg",
  },
]

export default function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-muted">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <p className="text-accent text-sm font-medium tracking-[0.3em] uppercase mb-4">Client Stories</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
            Love Notes From
            <span className="text-gradient-accent block mt-2">Our Clients</span>
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group bg-card p-8 lg:p-10 rounded-2xl shadow-lg space-y-6 relative overflow-hidden"
            >
              <motion.div
                animate={hoveredIndex === index ? { scale: 1, opacity: 0.1 } : { scale: 0.8, opacity: 0.05 }}
                transition={{ duration: 0.3 }}
                className="absolute top-4 right-4"
              >
                <Quote className="w-20 h-20 text-primary" />
              </motion.div>

              {/* Stars */}
              <div className="flex gap-1 relative z-10">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: index * 0.15 + i * 0.05 }}
                  >
                    <Star size={20} className="fill-primary text-primary" />
                  </motion.div>
                ))}
              </div>

              {/* Quote */}
              <motion.p
                animate={hoveredIndex === index ? { scale: 1.02 } : { scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-foreground text-lg leading-relaxed italic relative z-10"
              >
                "{testimonial.quote}"
              </motion.p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-border relative z-10">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-primary/20"
                >
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.author}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <div>
                  <div className="font-serif font-bold text-foreground text-lg">{testimonial.author}</div>
                  <div className="text-muted-foreground text-sm">{testimonial.role}</div>
                </div>
              </div>

              <motion.div
                animate={hoveredIndex === index ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 pointer-events-none"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
