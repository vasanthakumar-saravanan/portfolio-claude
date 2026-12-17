import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const Navigation = ({ isScrolled }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#projects', label: 'Projects' },
    { href: '#skills', label: 'Skills' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'py-3' : 'py-4'
    }`}>
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={`flex items-center justify-between rounded-2xl transition-all duration-300 ${
            isScrolled
              ? 'bg-zinc-950/40 backdrop-blur-xl border border-white/5 shadow-2xl px-6 py-3'
              : 'px-2 py-2'
          }`}
        >
          <a
            href="#home"
            className="font-mono font-semibold text-zinc-100 hover:text-white transition-colors relative group"
          >
            <span className="relative z-10">VS</span>
            <motion.span
              className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 rounded-lg blur-xl"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
            />
          </a>

          <div className="hidden md:flex items-center gap-1 bg-zinc-900/50 rounded-full p-1 border border-white/5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveSection(link.href.slice(1))}
                className="relative px-4 py-2 text-sm text-zinc-400 hover:text-zinc-100 transition-colors rounded-full"
              >
                {activeSection === link.href.slice(1) && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute inset-0 bg-zinc-800 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            ))}
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-zinc-400 hover:text-zinc-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </motion.div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-2 mx-4"
          >
            <div className="bg-zinc-950/80 backdrop-blur-xl border border-white/5 rounded-2xl p-4 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    setIsMobileMenuOpen(false)
                    setActiveSection(link.href.slice(1))
                  }}
                  className="block text-zinc-400 hover:text-zinc-100 transition-colors py-2"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navigation
