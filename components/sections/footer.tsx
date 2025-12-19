"use client"

import { motion } from "framer-motion"
import { Instagram, Facebook, Twitter, Linkedin } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-secondary text-secondary-foreground py-16 lg:py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center">
                <img
                  src="/Dlogo.png"
                  alt="Logo"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="font-serif text-3xl font-bold">
                <span className="text-primary">Diligent</span>
                <span className="text-white ml-1">Events</span>
              </div>
            </div>
            <p className="text-white/70 leading-relaxed">Transforming dreams into timeless celebrations since 2010.</p>
            {/* Social Links */}
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter, Linkedin].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
                >
                  <Icon size={18} className="text-white" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-serif text-xl font-bold text-white mb-6">Services</h3>
            <ul className="space-y-3">
              {["Luxury Weddings", "Destination Events", "Corporate Events", "Design & Décor", "Event Planning"].map(
                (item) => (
                  <li key={item}>
                    <a href="#" className="text-white/70 hover:text-primary transition-colors">
                      {item}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-serif text-xl font-bold text-white mb-6">Company</h3>
            <ul className="space-y-3">
              {["About Us", "Our Team", "Portfolio", "Testimonials", "Careers", "Press"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/70 hover:text-primary transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-xl font-bold text-white mb-6">Get In Touch</h3>
            <ul className="space-y-4 text-white/70">
              <li>
                <div className="text-xs uppercase tracking-wider text-white/50 mb-1">Email</div>
                <a href="mailto:hello@lumiereevents.com" className="hover:text-primary transition-colors">
                  ytailor466@gmail.com
                </a>
              </li>
              <li>
                <div className="text-xs uppercase tracking-wider text-white/50 mb-1">Phone</div>
                <a href="tel:+1234567890" className="hover:text-primary transition-colors">
                +91 8058137090
                </a>
              </li>
              <li>
                <div className="text-xs uppercase tracking-wider text-white/50 mb-1">Address</div>
                <p>
                Mukundgarh Office:
                Near Kanoria Hospital Circle, College Road, Mukundgarh
                  <br />
                 Jhunjhunu, Rajasthan
                </p>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">© {currentYear} Diligent Events. All rights reserved.</p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-white/50 hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-white/50 hover:text-primary transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>

      <motion.a
        href="https://www.rishirohilla.tech"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        whileHover={{ scale: 1.05 }}
        className="fixed bottom-4 right-4 z-50 px-3 py-2 rounded-lg glass-dark text-xs text-white/70 hover:text-primary transition-all duration-300 border border-white/10"
      >
        Crafted by <span className="text-primary font-medium">Rishi Rohilla</span>
      </motion.a>
    </footer>
  )
}
