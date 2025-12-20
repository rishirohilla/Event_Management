"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "glass-dark shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* <motion.a href="#" className="flex items-center gap-3" whileHover={{ scale: 1.05 }}>
            <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center overflow-hidden">
              <img src="/Dlogo.png" alt="Logo" className="w-full h-full object-cover" />
            </div>
            <div className="text-2xl lg:text-3xl font-serif font-bold tracking-tight">
              <span className="text-primary">Diligent</span>
              <span className="text-foreground ml-1">Events</span>
            </div>
          </motion.a> */}

<motion.a
  href="#"
  className="flex items-center gap-3"
  whileHover={{ scale: 1.05 }}
>
  <div className="w-12 h-12 lg:w-14 lg:h-14 flex items-center justify-center">
    <img
      src="/Dlogo.png"
      alt="Diligent Events Logo"
      className="w-full h-full object-contain"
    />
  </div>

  <div className="text-2xl lg:text-3xl font-serif font-bold tracking-tight">
    <span className="text-primary">Diligent</span>
    <span className="text-foreground ml-1">Events</span>
  </div>
</motion.a>


          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium tracking-wide hover:text-primary transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:block">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium tracking-wide"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Reach Us
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden p-2 text-foreground">
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass-dark border-t border-white/10"
          >
            <div className="container mx-auto px-4 py-6 space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-lg font-medium tracking-wide text-white hover:text-primary transition-colors py-2"
                >
                  {item.label}
                </a>
              ))}
              <Button
                size="lg"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-medium tracking-wide"
                onClick={() => {
                  setIsMobileMenuOpen(false)
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                }}
              >
                Reach Us
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
