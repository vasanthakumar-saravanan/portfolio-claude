import { motion } from 'framer-motion'
import { Github, ExternalLink, ChevronDown } from 'lucide-react'

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-zinc-100 to-zinc-400 bg-clip-text text-transparent">
            Vasanthakumar Saravanan
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 mb-8 leading-relaxed max-w-3xl mx-auto">
            Pre-final year B.Tech IT @ St. Joseph's Institute of Technology, Chennai
            <br />
            <span className="text-zinc-500">Competitive Programmer & Full-Stack / ML Builder</span>
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-12">
            <a
              href="#projects"
              className="px-6 py-3 bg-zinc-100 text-zinc-950 rounded-lg font-medium hover:bg-white transition-colors"
            >
              View Projects
            </a>
            <a
              href="https://github.com/vasanthakumar-saravanan"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-zinc-800 text-zinc-100 rounded-lg font-medium hover:bg-zinc-700 transition-colors inline-flex items-center gap-2"
            >
              <Github size={20} />
              GitHub
            </a>
          </div>

          <div className="flex flex-wrap gap-3 justify-center text-sm text-zinc-500">
            <span className="px-3 py-1 bg-zinc-900 rounded-full">LeetCode</span>
            <span className="px-3 py-1 bg-zinc-900 rounded-full">Codeforces</span>
            <span className="px-3 py-1 bg-zinc-900 rounded-full">AtCoder</span>
            <span className="px-3 py-1 bg-zinc-900 rounded-full">Full-Stack</span>
            <span className="px-3 py-1 bg-zinc-900 rounded-full">Machine Learning</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <a href="#about" className="text-zinc-500 hover:text-zinc-300 transition-colors">
            <ChevronDown size={32} className="animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
