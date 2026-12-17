import { motion } from 'framer-motion'
import { Code, Server, Database, Award } from 'lucide-react'

const Skills = () => {
  const skillCategories = [
    {
      icon: <Code className="w-6 h-6" />,
      title: 'Languages',
      skills: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C', 'SQL'],
      span: 'md:col-span-1',
    },
    {
      icon: <Server className="w-6 h-6" />,
      title: 'Web & Backend',
      skills: ['React', 'Node.js', 'Express', 'Next.js', 'Tailwind CSS', 'REST APIs'],
      span: 'md:col-span-1',
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: 'Cloud & Tools',
      skills: ['Git', 'Docker', 'AWS', 'Oracle Cloud', 'Redis', 'PostgreSQL', 'MongoDB'],
      span: 'md:col-span-2',
    },
  ]

  const certifications = [
    'Redis Associate Developer',
    'Oracle Cloud Infrastructure Foundation Associate',
  ]

  const marqueeSkills = [
    'React', 'TypeScript', 'Node.js', 'Python', 'Java', 'AWS', 'PostgreSQL',
    'Docker', 'Redis', 'MongoDB', 'Next.js', 'Tailwind CSS'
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
    <section id="skills" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-zinc-100">Skills & Certifications</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 mb-12 rounded-full" />

          {/* Animated Skills Marquee */}
          <div className="relative mb-12 overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#09090b] to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#09090b] to-transparent z-10" />
            <motion.div
              className="flex gap-4 py-4"
              animate={{ x: [0, -1400] }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: 'loop',
                  duration: 30,
                  ease: 'linear',
                },
              }}
            >
              {[...marqueeSkills, ...marqueeSkills].map((skill, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 px-6 py-3 bg-zinc-900/50 backdrop-blur-sm border border-white/5 rounded-full text-zinc-300 font-medium"
                >
                  {skill}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Bento Grid */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid md:grid-cols-2 gap-6 mb-8"
          >
            {skillCategories.map((category, index) => (
              <motion.div
                key={index}
                variants={item}
                whileHover={{ scale: 1.02, y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className={`${category.span} group relative bg-zinc-900/50 backdrop-blur-sm border border-white/5 rounded-2xl p-6 overflow-hidden`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  <div className="text-zinc-100 mb-4 w-12 h-12 rounded-xl bg-zinc-800/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-zinc-100 mb-4">{category.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="text-sm px-3 py-1.5 bg-zinc-800/50 text-zinc-300 rounded-lg border border-white/5 hover:border-white/10 hover:bg-zinc-800 transition-all"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="relative bg-zinc-900/50 backdrop-blur-sm border border-white/5 rounded-2xl p-6 overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-full blur-3xl" />
            <div className="relative z-10 flex items-start gap-3">
              <Award className="w-6 h-6 text-zinc-100 flex-shrink-0 mt-1" />
              <div className="flex-grow">
                <h3 className="text-xl font-semibold text-zinc-100 mb-4">Certifications</h3>
                <ul className="space-y-2">
                  {certifications.map((cert, index) => (
                    <li key={index} className="text-zinc-300 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
