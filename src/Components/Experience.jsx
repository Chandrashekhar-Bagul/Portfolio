import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiBriefcase, FiAward, FiCalendar, FiMapPin } from 'react-icons/fi'
import { SiHackerrank, SiCoursera, SiUdemy } from 'react-icons/si'

const Experience = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const experiences = [
    {
      role: 'Java Full Stack Developer Intern',
      company: 'Consultixs Pvt. Ltd.',
      location: 'Hyderabad, India',
      period: 'May 2025 – Oct 2025',
      type: 'Internship',
      description: [
        'Developed and maintained full-stack web applications using Spring Boot, React.js, Tailwind CSS, and Supabase',
        'Collaborated with senior developers to design responsive UI components and integrate REST APIs',
        'Worked on EQTY LYFE - A fintech platform for home equity access',
        'Gained hands-on experience in debugging, version control (Git), and deployment workflows',
      ],
      technologies: ['Spring Boot', 'React.js', 'Tailwind CSS', 'PostgreSQL', 'Spring Security'],
    },
  ]

  const certifications = [
    {
      title: 'Diploma in Advanced Computing (C-DAC)',
      issuer: 'MET, Bhujbal Knowledge City',
      date: '2024 - 2025',
      grade: 'Grade A',
      icon: FiAward,
    },
    {
      title: 'Java Fullstack Developer Internship',
      issuer: 'Consultixs Pvt. Ltd.',
      date: '2025',
      icon: FiBriefcase,
    },
    {
      title: 'HackerRank Java Certification',
      issuer: 'HackerRank',
      date: '2024',
      icon: SiHackerrank,
    },
    {
      title: 'Problem Solving Certifications',
      issuer: 'HackerRank & LeetCode',
      date: '2023 - 2024',
      icon: SiHackerrank,
    },
  ]

  const education = [
    {
      degree: 'Diploma in Advanced Computing (C-DAC)',
      institution: 'MET, Bhujbal Knowledge City',
      location: 'Nashik, India',
      period: 'Mar 2024 – Aug 2025',
      grade: 'Grade A',
      coursework: [
        'Object-Oriented Programming',
        'Web Programming Technologies',
        'Advanced Software Development',
        'Algorithms and Data Structures',
      ],
    },
    {
      degree: 'B.Tech',
      institution: 'SVKM, Institute of Technology',
      location: 'Dhule, India',
      period: 'Jul 2019 – Jun 2023',
      grade: 'CGPA: 7.73',
    },
  ]

  return (
    <section id="experience" className="section-padding bg-dark-500" ref={ref}>
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Experience & <span className="gradient-text">Education</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-400 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Experience & Education Timeline */}
          <div>
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <FiBriefcase className="text-primary-400" />
              Work Experience
            </h3>

            <div className="space-y-8 relative before:absolute before:left-0 before:top-0 before:bottom-0 before:w-0.5 before:bg-gradient-to-b before:from-primary-400 before:to-purple-500 pl-8">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: index * 0.2 }}
                  className="relative"
                >
                  {/* Timeline dot */}
                  <div className="absolute -left-[33px] top-0 w-3 h-3 bg-primary-400 rounded-full ring-4 ring-dark-500" />
                  
                  <div className="glass-card p-6 rounded-xl hover:bg-white/10 transition-all">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="text-xl font-bold text-gray-100 mb-1">{exp.role}</h4>
                        <p className="text-primary-400 font-semibold">{exp.company}</p>
                      </div>
                      <span className="px-3 py-1 bg-primary-500/20 text-primary-400 rounded-full text-xs font-semibold">
                        {exp.type}
                      </span>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-4">
                      <span className="flex items-center gap-1">
                        <FiCalendar className="text-primary-400" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <FiMapPin className="text-primary-400" />
                        {exp.location}
                      </span>
                    </div>

                    <ul className="space-y-2 mb-4">
                      {exp.description.map((item, i) => (
                        <li key={i} className="text-gray-400 text-sm flex gap-2">
                          <span className="text-primary-400 mt-1.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-dark-300 rounded-full text-xs text-primary-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Education */}
            <h3 className="text-2xl font-bold mb-8 mt-12 flex items-center gap-3">
              <FiAward className="text-primary-400" />
              Education
            </h3>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.2 }}
                  className="glass-card p-6 rounded-xl hover:bg-white/10 transition-all"
                >
                  <h4 className="text-xl font-bold text-gray-100 mb-2">{edu.degree}</h4>
                  <p className="text-primary-400 font-semibold mb-3">{edu.institution}</p>
                  
                  <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-4">
                    <span className="flex items-center gap-1">
                      <FiCalendar className="text-primary-400" />
                      {edu.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <FiMapPin className="text-primary-400" />
                      {edu.location}
                    </span>
                    <span className="px-3 py-1 bg-primary-500/20 text-primary-400 rounded-full text-xs font-semibold">
                      {edu.grade}
                    </span>
                  </div>

                  {edu.coursework && (
                    <div>
                      <p className="text-sm font-semibold text-gray-300 mb-2">Relevant Coursework:</p>
                      <div className="flex flex-wrap gap-2">
                        {edu.coursework.map((course, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-dark-300 rounded-full text-xs text-gray-400"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <FiAward className="text-primary-400" />
              Certifications & Achievements
            </h3>

            <div className="grid gap-6">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="glass-card p-6 rounded-xl hover:bg-white/10 transition-all flex gap-4"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                    <cert.icon className="text-2xl text-white" />
                  </div>
                  
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-gray-100 mb-1">{cert.title}</h4>
                    <p className="text-primary-400 text-sm mb-2">{cert.issuer}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <FiCalendar />
                      {cert.date}
                    </div>
                    {cert.grade && (
                      <span className="inline-block mt-2 px-3 py-1 bg-primary-500/20 text-primary-400 rounded-full text-xs font-semibold">
                        {cert.grade}
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Additional Achievements */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 }}
                className="glass-card p-6 rounded-xl"
              >
                <h4 className="text-lg font-bold text-gray-100 mb-4">Coding Platforms</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">HackerRank</span>
                    <span className="text-primary-400 font-semibold">⭐⭐⭐⭐⭐ (5-star Java)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">LeetCode</span>
                    <span className="text-primary-400 font-semibold">Active Problem Solver</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience