import React from 'react'
import { motion } from 'framer-motion'
import { FiHeart, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { SiLeetcode, SiHackerrank } from 'react-icons/si'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ]

  const socialLinks = [
    { icon: FiGithub, href: 'https://github.com/chandrashekhar-bagul', label: 'GitHub' },
    { icon: FiLinkedin, href: 'https://www.linkedin.com/in/chandrashekhar-bagul', label: 'LinkedIn' },
    { icon: SiHackerrank, href: 'https://www.hackerrank.com', label: 'HackerRank' },
    { icon: SiLeetcode, href: 'https://leetcode.com', label: 'LeetCode' },
    { icon: FiMail, href: 'mailto:cbagul@example.com', label: 'Email' },
  ]

  return (
    <footer className="bg-dark-400 border-t border-gray-800">
      <div className="container-custom px-4 py-12">
        {/* Top Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl font-bold gradient-text mb-4"
            >
              Chandrashekhar Bagul
            </motion.h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Full Stack Java Developer passionate about creating robust and scalable web applications.
              Always learning, always growing.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-gray-100 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.map((link, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors text-sm inline-block hover:translate-x-1 transform duration-200"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Social & Contact */}
          <div>
            <h4 className="text-lg font-semibold text-gray-100 mb-4">Connect With Me</h4>
            <div className="flex flex-wrap gap-3 mb-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.1, y: -3 }}
                  className="p-3 glass rounded-lg hover:bg-white/10 transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="text-xl text-gray-300 hover:text-primary-400 transition-colors" />
                </motion.a>
              ))}
            </div>
            <p className="text-gray-400 text-sm">
              📧 bchandrasekhar712@gmail.com<br />
              📍 Pune, Maharashtra
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-gray-400 text-sm text-center md:text-left flex items-center gap-1"
            >
              © {currentYear} Chandrashekhar Bagul. Made with{' '}
              <FiHeart className="text-red-500 inline animate-pulse" /> using React & Tailwind CSS
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 text-sm text-gray-400"
            >
              <a href="#home" className="hover:text-primary-400 transition-colors">
                Privacy Policy
              </a>
              <span>•</span>
              <a href="#home" className="hover:text-primary-400 transition-colors">
                Terms of Service
              </a>
            </motion.div>
          </div>

          {/* Scroll to Top */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-6"
          >
            <motion.a
              href="#home"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors text-sm font-medium"
            >
              ↑ Back to Top
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient Line */}
      <div className="h-1 bg-gradient-to-r from-primary-500 via-purple-500 to-pink-500" />
    </footer>
  )
}

export default Footer