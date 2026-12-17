import { motion } from 'framer-motion'
import { ExternalLink, Github, Star } from 'lucide-react'
import SpotlightCard from './SpotlightCard'

const Projects = () => {
  const projects = [
    {
      name: 'StudyMate',
      description: 'Comprehensive educational platform with study tools, resources, and collaborative features for students.',
      stars: 55,
      language: 'CSS',
      tech: ['React', 'CSS', 'Vercel'],
      url: 'https://github.com/vasanthakumar-saravanan/studymate',
      live: 'https://studymate-beta-six.vercel.app',
    },
    {
      name: 'Hand Cricket Python',
      description: 'Interactive Python-based hand cricket game with AI opponent and score tracking.',
      stars: 18,
      language: 'Python',
      tech: ['Python', 'Game Development'],
      url: 'https://github.com/vasanthakumar-saravanan/Hand-Cricket-Python',
    },
    {
      name: 'Program Tracker',
      description: 'Track coding practice across multiple platforms with analytics and progress visualization.',
      stars: 16,
      language: 'TypeScript',
      tech: ['TypeScript', 'React', 'Analytics'],
      url: 'https://github.com/vasanthakumar-saravanan/Program-Tracker-',
    },
    {
      name: 'Study Companion',
      description: 'AI-powered study assistant with personalized learning recommendations and progress tracking.',
      stars: 11,
      language: 'Python',
      tech: ['Python', 'AI/ML', 'Education'],
      url: 'https://github.com/vasanthakumar-saravanan/study_companion',
    },
    {
      name: 'Crop Disease Prediction',
      description: 'ML model for early detection and prediction of crop diseases using computer vision.',
      stars: 11,
      language: 'Python',
      tech: ['Python', 'TensorFlow', 'Computer Vision'],
      url: 'https://github.com/vasanthakumar-saravanan/Crop-Disease-Prediction',
    },
    {
      name: 'AI Smart Agriculture',
      description: 'Intelligent agricultural system leveraging AI for crop monitoring and yield optimization.',
      stars: 6,
      language: 'JavaScript',
      tech: ['JavaScript', 'AI', 'IoT'],
      url: 'https://github.com/vasanthakumar-saravanan/AI-Smart-Agriculture',
      live: 'https://ai-smart-agriculture.vercel.app',
    },
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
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
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-zinc-100">Featured Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 mb-12 rounded-full" />

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid md:grid-cols-2 gap-6"
          >
            {projects.map((project, index) => (
              <motion.div key={index} variants={item}>
                <SpotlightCard className="p-6 h-full flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-semibold text-zinc-100 group-hover:text-white transition-colors">
                      {project.name}
                    </h3>
                    <div className="flex items-center gap-1.5 text-zinc-500 text-sm bg-zinc-800/50 px-2.5 py-1 rounded-full">
                      <Star size={14} className="fill-zinc-500" />
                      <span>{project.stars}</span>
                    </div>
                  </div>

                  <p className="text-zinc-400 mb-4 leading-relaxed flex-grow">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs px-3 py-1.5 bg-zinc-800/50 text-zinc-300 rounded-full border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors inline-flex items-center gap-1.5 group/link"
                    >
                      <Github size={16} className="group-hover/link:scale-110 transition-transform" />
                      Code
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors inline-flex items-center gap-1.5 group/link"
                      >
                        <ExternalLink size={16} className="group-hover/link:scale-110 transition-transform" />
                        Live
                      </a>
                    )}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
