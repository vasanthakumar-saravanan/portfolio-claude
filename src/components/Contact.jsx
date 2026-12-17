import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, ExternalLink } from 'lucide-react'

const Contact = () => {
  const contacts = [
    {
      icon: <Mail className="w-6 h-6" />,
      label: 'Email',
      value: 'vasanthakumar.saravanan.01@gmail.com',
      href: 'mailto:vasanthakumar.saravanan.01@gmail.com',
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

  return (
    <section id="contact" className="py-20 px-4 bg-zinc-900/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-zinc-100">Get In Touch</h2>
          <div className="w-20 h-1 bg-zinc-700 mb-12"></div>

          <p className="text-zinc-300 text-lg mb-12 leading-relaxed">
            I'm always open to discussing new projects, opportunities, or collaborations.
            Feel free to reach out through any of the channels below.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {contacts.map((contact, index) => (
              <motion.a
                key={index}
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-zinc-700 transition-all group"
              >
                <div className="text-zinc-100 mb-4 group-hover:scale-110 transition-transform">
                  {contact.icon}
                </div>
                <h3 className="text-sm font-semibold text-zinc-500 mb-2">{contact.label}</h3>
                <p className="text-zinc-300 group-hover:text-zinc-100 transition-colors break-all">
                  {contact.value}
                </p>
                <div className="mt-4 text-zinc-500 group-hover:text-zinc-300 transition-colors">
                  <ExternalLink size={16} />
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
