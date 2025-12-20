// "use client"

// import { motion } from "framer-motion"
// import { useInView } from "framer-motion"
// import { useRef } from "react"

// export default function CTASection() {
//   const ref = useRef(null)
//   const isInView = useInView(ref, { once: true, amount: 0.3 })

//   return (
//     <section id="contact" ref={ref} className="relative py-32 lg:py-40 overflow-hidden">
//       {/* Background Image */}
//       <div className="absolute inset-0">
//         <img
//           src="/placeholder.svg?height=800&width=1920"
//           alt="Contact background"
//           className="w-full h-full object-cover"
//         />
//         <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60" />
//       </div>

//       {/* Animated particles */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         {[...Array(15)].map((_, i) => (
//           <motion.div
//             key={i}
//             className="absolute w-2 h-2 bg-primary/20 rounded-full"
//             style={{
//               left: `${Math.random() * 100}%`,
//               top: `${Math.random() * 100}%`,
//             }}
//             animate={{
//               scale: [1, 1.5, 1],
//               opacity: [0.3, 0.8, 0.3],
//             }}
//             transition={{
//               duration: 3 + Math.random() * 2,
//               repeat: Number.POSITIVE_INFINITY,
//               delay: Math.random() * 2,
//             }}
//           />
//         ))}
//       </div>

//       {/* Content */}
//       <div className="relative z-10 container mx-auto px-4 lg:px-8">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={isInView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.8 }}
//           className="max-w-4xl mx-auto text-center space-y-10"
//         >
//           <div className="space-y-6">
//             <p className="text-primary text-sm font-medium tracking-[0.3em] uppercase">Let's Begin</p>
//             <h2 className="font-serif text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-tight text-balance">
//               Let's Create Something
//               <span className="text-gradient-primary block mt-2">Unforgettable</span>
//             </h2>
//             <p className="text-white/80 text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed text-pretty">
//               Your dream celebration awaits. Share your vision with us, and we'll transform it into an extraordinary
//               reality.
//             </p>
//           </div>

//           {/* Contact info */}
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={isInView ? { opacity: 1 } : {}}
//             transition={{ duration: 0.8, delay: 0.3 }}
//             className="pt-12 space-y-6"
//           >
//             <div className="text-white/60 text-sm tracking-widest uppercase">Reach us directly</div>
//             <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-lg text-white">
//               <a
//                 href="mailto:hello@lumiereevents.com"
//                 className="hover:text-primary transition-colors hover:scale-105 transform duration-300"
//               >
//                 +91 8058137090
//               </a>
//               <span className="hidden sm:block text-white/30">•</span>
//               <a
//                 href="tel:+1234567890"
//                 className="hover:text-primary transition-colors hover:scale-105 transform duration-300"
//               >
//                 Mukesh Kumar
//               </a>
//             </div>
//           </motion.div>
//         </motion.div>
//       </div>
//     </section>
//   )
// }


"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { MapPin, ExternalLink } from "lucide-react"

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
                ytailor466@gmail.com
              </a>
              <span className="hidden sm:block text-white/30">•</span>
              <a
                href="tel:+1234567890"
                className="hover:text-primary transition-colors hover:scale-105 transform duration-300"
              >
                +91 8058137090

              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="pt-12"
          >
            <a
              href="https://maps.app.goo.gl/KxPdrcK7jc2sJuYB6"
              target="_blank"
              rel="noopener noreferrer"
              className="group block max-w-3xl mx-auto"
            >
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10 transition-all duration-500 hover:scale-[1.02] hover:border-primary/30">
                {/* Animated gradient border */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Map content */}
                <div className="relative p-8 md:p-12">
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    {/* Map icon with animation */}
                    <motion.div
                      className="flex-shrink-0"
                      animate={{
                        y: [0, -10, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                      }}
                    >
                      <div className="relative">
                        <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full" />
                        <div className="relative w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-500">
                          <MapPin className="w-10 h-10 md:w-12 md:h-12 text-white" />
                        </div>
                      </div>
                    </motion.div>

                    {/* Text content */}
                    <div className="flex-1 text-center md:text-left space-y-3">
                      <div className="flex items-center justify-center md:justify-start gap-3">
                        <h3 className="text-2xl md:text-3xl font-serif font-bold text-white">Visit Our Studio</h3>
                        <ExternalLink className="w-5 h-5 text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                      </div>
                      <p className="text-white/70 text-base md:text-lg leading-relaxed">
                        Step into our world of elegance and discover where luxury meets creativity.
                        <span className="block mt-2 text-primary/90 font-medium">
                          Click to view location on Google Maps
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Decorative elements */}
                  <div className="absolute top-4 right-4 w-32 h-32 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-4 left-4 w-24 h-24 bg-gradient-to-tr from-accent/10 to-primary/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Animated shine effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100"
                  animate={{
                    x: ["-100%", "100%"],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatDelay: 2,
                  }}
                />
              </div>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
