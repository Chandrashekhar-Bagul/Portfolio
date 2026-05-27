import React from 'react'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi'
import { SiLeetcode, SiHackerrank } from 'react-icons/si'

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center section-padding pt-24">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container-custom text-center"
      >
        {/* Greeting */}
        <motion.p
          variants={itemVariants}
          className="text-primary-400 text-lg md:text-xl mb-4 font-medium"
        >
          Hello, I'm
        </motion.p>

        {/* Name */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6"
        >
          <span className="gradient-text">Chandrashekhar Bagul</span>
        </motion.h1>

        {/* Animated Role */}
        <motion.div variants={itemVariants} className="mb-8">
          <TypeAnimation
            sequence={[
              'Full Stack Java Developer',
              2000,
              'Spring Boot Expert',
              2000,
              'React.js Developer',
              2000,
              'Problem Solver',
              2000,
            ]}
            wrapper="h2"
            speed={50}
            className="text-2xl md:text-4xl lg:text-5xl font-semibold text-gray-300"
            repeat={Infinity}
          />
        </motion.div>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          Passionate developer skilled in{' '}
          <span className="text-primary-400 font-semibold">Java</span>,{' '}
          <span className="text-primary-400 font-semibold">Spring Boot</span>,{' '}
          <span className="text-primary-400 font-semibold">React.js</span>,{' '}
          <span className="text-primary-400 font-semibold">MySQL</span>, and modern web technologies.
          Building robust and scalable full-stack applications.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap gap-4 justify-center mb-12"
        >
          <motion.a
            href="#contact"
            className="btn-primary flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FiMail />
            Get In Touch
          </motion.a>
          
          <motion.a
            href="resume.pdf"
            download
            className="btn-secondary flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FiDownload />
            Download Resume
          </motion.a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center gap-6"
        >
          {[
            { icon: FiGithub, href: 'https://github.com/chandrashekhar-bagul', label: 'GitHub' },
            { icon: FiLinkedin, href: 'https://www.linkedin.com/in/bagul-chandrashekhar/', label: 'LinkedIn' },
            { icon: SiHackerrank, href: 'http://hackerrank.com/profile/bchandrasekhar72', label: 'HackerRank' },
            { icon: SiLeetcode, href: 'https://leetcode.com', label: 'LeetCode' },
          ].map((social, index) => (
            <motion.a
              key={index}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 glass rounded-lg hover:bg-white/10 transition-all group"
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              aria-label={social.label}
            >
              <social.icon className="text-2xl text-gray-300 group-hover:text-primary-400 transition-colors" />
            </motion.a>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-6 h-10 border-2 border-primary-400 rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-2 h-2 bg-primary-400 rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero