import { motion } from 'framer-motion'
import { Github, ChevronDown } from 'lucide-react'

const Hero = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20, filter: 'blur(10px)' },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        type: 'spring',
        stiffness: 260,
        damping: 24,
      },
    },
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16 relative">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-4xl mx-auto text-center"
      >
        <motion.h1
          variants={item}
          className="text-5xl md:text-7xl font-bold mb-6 relative"
        >
          <span className="relative inline-block">
            <span className="relative z-10 bg-gradient-to-br from-zinc-50 via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
              Vasanthakumar Saravanan
            </span>
            <motion.span
              className="absolute -inset-1 bg-gradient-to-r from-indigo-500/30 via-cyan-500/30 to-emerald-500/30 blur-2xl"
              animate={{
                opacity: [0.3, 0.6, 0.3],
                scale: [0.98, 1.02, 0.98],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </span>
        </motion.h1>

        <motion.p variants={item} className="text-lg md:text-xl text-zinc-400 mb-8 leading-relaxed max-w-3xl mx-auto">
          Pre-final year B.Tech IT @ St. Joseph's Institute of Technology, Chennai
          <br />
          <span className="text-zinc-500">Competitive Programmer & Full-Stack / ML Builder</span>
        </motion.p>

        <motion.div variants={item} className="flex flex-wrap gap-4 justify-center mb-12">
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            className="group relative px-8 py-4 bg-zinc-100 text-zinc-950 rounded-xl font-medium overflow-hidden"
          >
            <motion.span
              className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-cyan-500"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
            <span className="relative z-10 group-hover:text-white transition-colors">View Projects</span>
          </motion.a>

          <motion.a
            href="https://github.com/vasanthakumar-saravanan"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            className="relative px-8 py-4 rounded-xl font-medium inline-flex items-center gap-2 overflow-hidden group"
          >
            <span className="absolute inset-0 bg-zinc-800 group-hover:bg-zinc-700 transition-colors" />
            <span className="absolute inset-0 border border-white/10 rounded-xl" />
            <Github size={20} className="relative z-10" />
            <span className="relative z-10">GitHub</span>
          </motion.a>
        </motion.div>

        <motion.div variants={item} className="flex flex-wrap gap-3 justify-center text-sm">
          {['LeetCode', 'Codeforces', 'AtCoder', 'Full-Stack', 'Machine Learning'].map((tag) => (
            <motion.span
              key={tag}
              whileHover={{ scale: 1.1, y: -2 }}
              className="px-4 py-2 bg-zinc-900/50 backdrop-blur-sm text-zinc-400 rounded-full border border-white/5"
            >
              {tag}
            </motion.span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <a href="#about" className="text-zinc-500 hover:text-zinc-300 transition-colors">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown size={32} />
            </motion.div>
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
