import { motion } from 'framer-motion'
import { Code, Server, Database, Award } from 'lucide-react'

const Skills = () => {
  const skillCategories = [
    {
      icon: <Code className="w-6 h-6" />,
      title: 'Languages',
      skills: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C++', 'SQL'],
    },
    {
      icon: <Server className="w-6 h-6" />,
      title: 'Web & Backend',
      skills: ['React', 'Node.js', 'Express', 'Next.js', 'Tailwind CSS', 'REST APIs'],
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: 'Cloud & Tools',
      skills: ['Git', 'Docker', 'AWS', 'Oracle Cloud', 'Redis', 'PostgreSQL', 'MongoDB'],
    },
  ]

  const certifications = [
    'Redis Associate Developer',
    'Oracle Cloud Infrastructure Foundation Associate',
  ]

  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-zinc-100">Skills & Certifications</h2>
          <div className="w-20 h-1 bg-zinc-700 mb-12"></div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {skillCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-zinc-900 border border-zinc-800 rounded-xl p-6"
              >
                <div className="text-zinc-100 mb-4">{category.icon}</div>
                <h3 className="text-xl font-semibold text-zinc-100 mb-4">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="text-sm px-3 py-1 bg-zinc-800 text-zinc-300 rounded-lg hover:bg-zinc-700 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-zinc-900 border border-zinc-800 rounded-xl p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <Award className="w-6 h-6 text-zinc-100" />
              <h3 className="text-xl font-semibold text-zinc-100">Certifications</h3>
            </div>
            <ul className="space-y-2">
              {certifications.map((cert, index) => (
                <li key={index} className="text-zinc-300 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-zinc-600 rounded-full"></span>
                  {cert}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
