"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { X } from "lucide-react"

const galleryCategories = [
  {
    title: "Luxury Weddings",
    mainImage: "/Flower.png",
    images: [
      "/Flower.png",
      "/Haldi.png",
      "/HalidPhotio.png",
      "/Mehandi.png",
      "/Memories.png",
      "/Others1.jpg",
      "/Others2.jpg",
      "/Others3.jpg",
      "/Others4.jpg",
    ],
  },
  {
    title: "Destination Weddings",
    mainImage: "/wedding-venue-decor-chandeliers-elegant.jpg",
    images: [
      "/Wedding2.jpg",
      "/Wedding3.jpg",
      "/Wedding4.jpg",
      "/Wedding5.jpg",
      "/WeddingCelebrations.jpg",
      "/Sangeet.png",
      "/Religious5.jpg",
      "/Religious4.jpg",
      "/Religious3.jpg",
    ],
  },
  {
    title: "Sangeet/Reception Events",
    mainImage: "/Reception.jpg",
    images: [
      "/Religious1.jpg",
      "/Religious2.jpg",
      "/Religious3.jpg",
      "/Others5.jpg",
    ],
  },
  {
    title: "Event Design",
    mainImage: "/Bday.png",
    images: [
      "/Bhat.png",
      "/Birthday.png",
      "/Wedding1.jpg",
      "/Bday.png",
    ],
  },
]

export default function GallerySection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<(typeof galleryCategories)[0] | null>(null)

  return (
    <section id="gallery" ref={ref} className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <p className="text-primary text-sm font-medium tracking-[0.3em] uppercase mb-4">Visual Showcase</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
            Moments We've
            <span className="text-gradient-primary block mt-2">Created</span>
          </h2>
          <p className="text-muted-foreground text-lg mt-6 leading-relaxed">
            A glimpse into the extraordinary celebrations we've brought to life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {galleryCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => setSelectedCategory(category)}
              className="relative group overflow-hidden rounded-2xl cursor-pointer h-[400px]"
            >
              <img
                src={category.mainImage || "/placeholder.svg"}
                alt={category.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
                <div className="absolute bottom-0 left-0 right-0 p-8 space-y-2">
                  <motion.h3
                    initial={{ y: 20, opacity: 0 }}
                    animate={hoveredIndex === index ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="font-serif text-3xl lg:text-4xl font-bold text-white"
                  >
                    {category.title}
                  </motion.h3>
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={hoveredIndex === index ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                    className="flex items-center gap-2 text-primary font-medium"
                  >
                    View Gallery
                    <svg
                      className="w-5 h-5 group-hover:translate-x-2 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </motion.div>
                </div>
              </div>

              {/* Glow effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="absolute inset-0 bg-primary/10" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedCategory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCategory(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-7xl max-h-[90vh] overflow-y-auto glass-dark rounded-3xl p-6 lg:p-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCategory(null)}
                className="absolute top-6 right-6 z-10 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors backdrop-blur-sm"
              >
                <X className="w-6 h-6 text-white" />
              </button>

              {/* Modal Content */}
              <div className="space-y-8">
                {/* Header */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="space-y-2"
                >
                  <h3 className="font-serif text-4xl lg:text-5xl font-bold text-white">{selectedCategory.title}</h3>
                  <p className="text-white/60 text-lg">{selectedCategory.images.length} beautiful moments captured</p>
                </motion.div>

                {/* Image Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                  {selectedCategory.images.map((img, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.05, type: "spring", damping: 20 }}
                      whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                      className="relative aspect-[4/3] rounded-xl overflow-hidden group cursor-pointer"
                    >
                      <img
                        src={img || "/placeholder.svg"}
                        alt={`${selectedCategory.title} ${idx + 1}`}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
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
