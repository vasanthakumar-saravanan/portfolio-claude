import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Github, Linkedin, Check, Copy } from 'lucide-react'

const Contact = () => {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText('vasanthakumar.saravanan.01@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const contacts = [
    {
      icon: <Mail className="w-6 h-6" />,
      label: 'Email',
      value: 'vasanthakumar.saravanan.01@gmail.com',
      href: 'mailto:vasanthakumar.saravanan.01@gmail.com',
      action: handleCopyEmail,
      showCopy: true,
    },
    {
      icon: <Github className="w-6 h-6" />,
      label: 'GitHub',
      value: '@vasanthakumar-saravanan',
      href: 'https://github.com/vasanthakumar-saravanan',
    },
    {
      icon: <Linkedin className="w-6 h-6" />,
      label: 'LinkedIn',
      value: 'Connect with me',
      href: 'https://linkedin.com/in/vasanthakumar-saravanan',
    },
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 260,
        damping: 24,
      },
    },
  }

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-zinc-100">Get In Touch</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 mb-12 rounded-full" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="relative bg-zinc-900/50 backdrop-blur-sm border border-white/5 rounded-2xl p-8 mb-12 overflow-hidden"
          >
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br from-indigo-500/20 to-transparent rounded-full blur-3xl" />
            <p className="relative z-10 text-zinc-300 text-lg leading-relaxed">
              I'm always open to discussing new projects, opportunities, or collaborations.
              Feel free to reach out through any of the channels below.
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid md:grid-cols-3 gap-6"
          >
            {contacts.map((contact, index) => (
              <motion.div key={index} variants={item}>
                <motion.div
                  whileHover={{ scale: 1.05, y: -4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  className="group relative bg-zinc-900/50 backdrop-blur-sm border border-white/5 rounded-2xl p-6 overflow-hidden h-full"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative z-10">
                    <div className="text-zinc-100 mb-4 w-12 h-12 rounded-xl bg-zinc-800/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                      {contact.icon}
                    </div>
                    <h3 className="text-sm font-semibold text-zinc-500 mb-2 uppercase tracking-wider">{contact.label}</h3>
                    <p className="text-zinc-300 group-hover:text-zinc-100 transition-colors break-all mb-4">
                      {contact.value}
                    </p>

                    <div className="flex gap-2">
                      <a
                        href={contact.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-grow text-center px-4 py-2 bg-zinc-800/50 hover:bg-zinc-800 text-zinc-300 hover:text-zinc-100 rounded-lg text-sm transition-all border border-white/5"
                      >
                        Open
                      </a>

                      {contact.showCopy && (
                        <motion.button
                          onClick={contact.action}
                          whileTap={{ scale: 0.95 }}
                          className="px-4 py-2 bg-zinc-800/50 hover:bg-zinc-800 text-zinc-300 hover:text-zinc-100 rounded-lg transition-all border border-white/5"
                        >
                          <AnimatePresence mode="wait">
                            {copied ? (
                              <motion.div
                                key="check"
                                initial={{ scale: 0, rotate: -180 }}
                                animate={{ scale: 1, rotate: 0 }}
                                exit={{ scale: 0, rotate: 180 }}
                              >
                                <Check size={16} className="text-emerald-500" />
                              </motion.div>
                            ) : (
                              <motion.div
                                key="copy"
                                initial={{ scale: 0, rotate: 180 }}
                                animate={{ scale: 1, rotate: 0 }}
                                exit={{ scale: 0, rotate: -180 }}
                              >
                                <Copy size={16} />
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.button>
                      )}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
