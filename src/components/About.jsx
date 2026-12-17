import { motion } from 'framer-motion'
import { Code2, Trophy, Rocket } from 'lucide-react'

const About = () => {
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

  const highlights = [
    {
      icon: <Trophy className="w-6 h-6" />,
      title: 'Competitive Programming',
      description: 'Active on LeetCode, Codeforces, and AtCoder. Solving algorithmic challenges to sharpen problem-solving skills.',
      span: 'col-span-1',
    },
    {
      icon: <Code2 className="w-6 h-6" />,
      title: 'Full-Stack Development',
      description: 'Building modern web applications with React, Node.js, TypeScript, and cloud technologies.',
      span: 'col-span-1',
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      title: 'Machine Learning',
      description: 'Exploring ML/AI applications, from smart agriculture to educational tools and AI assistants.',
      span: 'col-span-2 md:col-span-1',
    },
  ]

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-zinc-100">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 mb-12 rounded-full" />

          {/* Bento Grid Layout */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid md:grid-cols-2 gap-6 mb-8"
          >
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                variants={item}
                whileHover={{ scale: 1.02, y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className={`${highlight.span} group relative bg-zinc-900/50 backdrop-blur-sm border border-white/5 rounded-2xl p-6 overflow-hidden`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="text-zinc-100 mb-4 w-12 h-12 rounded-xl bg-zinc-800/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {highlight.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-zinc-100 mb-3">{highlight.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{highlight.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="relative bg-zinc-900/50 backdrop-blur-sm border border-white/5 rounded-2xl p-8 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-500/10 to-transparent rounded-full blur-3xl" />
            <p className="relative z-10 text-zinc-300 leading-relaxed text-lg">
              I'm a pre-final year B.Tech Information Technology student at St. Joseph's Institute of Technology, Chennai.
              My journey in tech spans competitive programming, full-stack development, and machine learning.
              I enjoy building practical solutions that solve real-world problems, from educational platforms to AI-powered tools.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
