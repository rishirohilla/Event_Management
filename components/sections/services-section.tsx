"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Heart, Plane, Briefcase, Palette, X } from "lucide-react"

const services = [
  {
    icon: Heart,
    title: "Luxury Weddings",
    description: "Bespoke wedding experiences that capture your unique love story with sophistication and grandeur.",
    color: "text-accent",
    image: "/Flower.png",
    gallery: [
      "/Flower.png",
      "/Others1.jpg",
      "/Others2.jpg",
      "/Others3.jpg",
      "/Others4.jpg",
      "/Others5.jpg",
    ],
    details:
      "Our luxury wedding services include comprehensive planning, design, and execution. From intimate ceremonies to grand celebrations, we craft unforgettable experiences that reflect your unique love story. Every detail is meticulously curated to create a seamless and magical day.",
  },
  {
    icon: Plane,
    title: "Destination Events",
    description:
      "Curated celebrations in the world's most breathtaking locations, seamlessly executed from concept to reality.",
    color: "text-primary",
    image: "/Wedding4.jpg",
    gallery: [
      "/Wedding1.jpg",
      "/Wedding2.jpg",
      "/Wedding3.jpg",
      "/Wedding4.jpg",
      "/Wedding5.jpg",
      "/Religious5.jpg",
    ],
    details:
      "Transform breathtaking locations into your dream celebration. We handle all logistics, from venue scouting to guest accommodations, ensuring a flawless destination event. Our global network allows us to create extraordinary experiences in the world's most stunning settings.",
  },
  {
    icon: Briefcase,
    title: "Religious Ceremonies",
    description: "We specialize in creating sacred atmospheres for religious ceremonies and festivals with authentic traditional decorations.",
    color: "text-gold",
    image: "/Religious5.jpg",
    gallery: [
      "/Religious1.jpg",
      "/Religious2.jpg",
      "/Religious3.jpg",
      "/Religious4.jpg",
      "/Religious5.jpg",
      "/Others5.jpg",
    ],
    details:
      "We specialize in creating sacred atmospheres for religious ceremonies and festivals with authentic traditional decorations. Like Shri Ganesh Decorations - Traditional temple-style setups, Festival Celebrations - Customized for various occasions, Pooja Arrangements - Complete setup with all essentials, Sacred Thread Ceremonies - Traditional decorations",
  },
  {
    icon: Palette,
    title: "Special Celebrations",
    description: "Every milestone deserves a perfect celebration. We create customized decorations for all your special moments.",
    color: "text-accent",
    image: "/WeddingCelebrations.jpg",
    gallery: [
      "/Bday.png",
      "/Bhat.png",
      "/Birthday.png",
      "/Haldi.png",

    ],
    details:
      "Every milestone deserves a perfect celebration. We create customized decorations for all your special moments. Like Birthday Parties - Themed decorations for all ages, Engagement Ceremonies - Romantic and elegant setups, Anniversary Celebrations - Personalized arrangements, Corporate Events - Professional and impressive decorations",
  },
]

export default function ServicesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const [selectedService, setSelectedService] = useState<(typeof services)[0] | null>(null)

  return (
    <section id="services" ref={ref} className="py-24 lg:py-32 gradient-luxury">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <p className="text-primary text-sm font-medium tracking-[0.3em] uppercase mb-4">What We Offer</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight text-balance">
            Signature Services
          </h2>
          <p className="text-white/70 text-lg mt-6 leading-relaxed">
            Every service we offer is designed with one goal: to exceed your expectations
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                onClick={() => setSelectedService(service)}
                className="group relative glass-dark rounded-2xl cursor-pointer overflow-hidden"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/50 to-transparent" />
                </div>

                {/* Hover glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10 p-8 lg:p-10 space-y-6">
                  <div className={`${service.color} transition-transform duration-300 group-hover:scale-110`}>
                    <Icon size={48} strokeWidth={1.5} />
                  </div>

                  <h3 className="font-serif text-2xl lg:text-3xl font-bold text-white">{service.title}</h3>

                  <p className="text-white/70 text-base lg:text-lg leading-relaxed">{service.description}</p>

                  <div className="flex items-center gap-2 text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    View Gallery
                    <svg
                      className="w-5 h-5 group-hover:translate-x-2 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl max-h-[90vh] overflow-y-auto glass-dark rounded-3xl p-6 lg:p-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-6 right-6 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <X className="w-6 h-6 text-white" />
              </button>

              {/* Modal Content */}
              <div className="space-y-8">
                {/* Header */}
                <div className="space-y-4">
                  <div className={`${selectedService.color}`}>
                    <selectedService.icon size={56} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-serif text-4xl lg:text-5xl font-bold text-white">{selectedService.title}</h3>
                  <p className="text-white/70 text-lg leading-relaxed max-w-3xl">{selectedService.details}</p>
                </div>

                {/* Gallery Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {selectedService.gallery.map((img, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.05 }}
                      className="relative aspect-square rounded-xl overflow-hidden group"
                    >
                      <img
                        src={img || "/placeholder.svg"}
                        alt={`${selectedService.title} ${idx + 1}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
