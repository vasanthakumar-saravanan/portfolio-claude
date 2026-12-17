import { motion } from 'framer-motion'
import { Code2, Trophy, Rocket } from 'lucide-react'

const About = () => {
  const highlights = [
    {
      icon: <Trophy className="w-6 h-6" />,
      title: 'Competitive Programming',
      description: 'Active on LeetCode, Codeforces, and AtCoder. Solving algorithmic challenges to sharpen problem-solving skills.',
    },
    {
      icon: <Code2 className="w-6 h-6" />,
      title: 'Full-Stack Development',
      description: 'Building modern web applications with React, Node.js, TypeScript, and cloud technologies.',
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      title: 'Machine Learning',
      description: 'Exploring ML/AI applications, from smart agriculture to educational tools and AI assistants.',
    },
  ]

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-zinc-100">About Me</h2>
          <div className="w-20 h-1 bg-zinc-700 mb-12"></div>

          <div className="grid md:grid-cols-3 gap-8">
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-zinc-700 transition-colors"
              >
                <div className="text-zinc-100 mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold text-zinc-100 mb-3">{item.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-12 bg-zinc-900 border border-zinc-800 rounded-xl p-8"
          >
            <p className="text-zinc-300 leading-relaxed text-lg">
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
