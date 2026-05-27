import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FiAward, FiCode, FiDatabase, FiGitBranch } from 'react-icons/fi'
import profileImage from '../assets/profile.png'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const stats = [
    { icon: FiCode, label: 'Projects Completed', value: '10+' },
    { icon: FiAward, label: 'Certifications', value: '5+' },
    { icon: FiDatabase, label: 'Technologies', value: '15+' },
    { icon: FiGitBranch, label: 'GitHub Repos', value: '20+' },
  ]

  return (
    <section id="about" className="section-padding bg-dark-400" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-400 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image/Illustration Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full aspect-square max-w-md mx-auto">
              {/* Placeholder for profile image */}
              <div className="absolute inset-0 glass-card rounded-2xl overflow-hidden flex items-center justify-center">
                <div className="text-center p-8">
                  <img
  src={profileImage}
  alt="Chandrashekhar Bagul"
  className="w-64 h-64 mx-auto mb-6 rounded-full object-cover border-4 border-primary-500 shadow-lg shadow-primary-500/30"
/>
                  <p className="text-gray-400 text-md">Java Developer/Full Stack Developer</p>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary-500/20 rounded-full blur-2xl animate-pulse" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl animate-pulse" />
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-3xl font-bold mb-6 text-gray-100">
              Passionate Full Stack Developer
            </h3>
            
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                I'm a highly skilled software developer with expertise in both{' '}
                <span className="text-primary-400 font-semibold">back-end</span> and{' '}
                <span className="text-primary-400 font-semibold">front-end</span> technologies,
                focused on building robust and scalable systems.
              </p>
              
              <p>
                With significant experience in{' '}
                <span className="text-primary-400 font-semibold">Java</span>,{' '}
                <span className="text-primary-400 font-semibold">Spring Boot</span>,{' '}
                <span className="text-primary-400 font-semibold">React.js</span>, and{' '}
                <span className="text-primary-400 font-semibold">MySQL</span>, I specialize in
                creating dynamic, user-friendly applications and RESTful APIs.
              </p>
              
              <p>
                Currently completing my{' '}
                <span className="text-primary-400 font-semibold">Diploma in Advanced Computing (C-DAC)</span>{' '}
                with Grade A, I have hands-on experience from my internship at{' '}
                <span className="text-primary-400 font-semibold">Consultixs Pvt. Ltd.</span> where I
                worked on the EQTY LYFE fintech platform.
              </p>
              
              <p>
                I'm an active problem solver on platforms like{' '}
                <span className="text-primary-400 font-semibold">HackerRank</span> and{' '}
                <span className="text-primary-400 font-semibold">LeetCode</span>, constantly improving
                my algorithmic thinking and coding skills.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="glass-card p-4 rounded-xl text-center group hover:bg-white/10 transition-all"
                  whileHover={{ scale: 1.05 }}
                >
                  <stat.icon className="text-3xl text-primary-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                  <p className="text-2xl font-bold text-gray-100">{stat.value}</p>
                  <p className="text-sm text-gray-400">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About