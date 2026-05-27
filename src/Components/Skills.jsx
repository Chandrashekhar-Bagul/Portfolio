import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { 
  FaJava, FaReact, FaNodeJs, FaDatabase, FaGitAlt, FaHtml5, FaCss3Alt 
} from 'react-icons/fa'
import { 
  SiSpringboot, SiJavascript, SiMysql, SiMongodb, SiPostman, 
  SiIntellijidea, SiTailwindcss, SiHibernate,
  SiPostgresql
} from 'react-icons/si'

const Skills = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React.js', icon: FaReact, level: 85, color: '#61DAFB' },
        { name: 'JavaScript', icon: SiJavascript, level: 80, color: '#F7DF1E' },
        { name: 'HTML5', icon: FaHtml5, level: 90, color: '#E34F26' },
        { name: 'CSS3', icon: FaCss3Alt, level: 85, color: '#1572B6' },
        { name: 'Tailwind CSS', icon: SiTailwindcss, level: 80, color: '#06B6D4' },
      ],
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Java', icon: FaJava, level: 90, color: '#007396' },
        { name: 'Spring Boot', icon: SiSpringboot, level: 85, color: '#6DB33F' },
        { name: 'Hibernate', icon: SiHibernate, level: 80, color: '#59666C' },
        { name: 'Node.js', icon: FaNodeJs, level: 75, color: '#339933' },
        { name: 'REST APIs', icon: FaDatabase, level: 85, color: '#0EA5E9' },
      ],
    },
    {
      title: 'Database',
      skills: [
        { name: 'MySQL', icon: SiMysql, level: 85, color: '#4479A1' },
        { name: 'PostgreSQL', icon: SiPostgresql, level: 80, color: '#4169E1' },
        { name: 'MongoDB', icon: SiMongodb, level: 75, color: '#47A248' },
      ],
    },
    {
      title: 'Tools & Others',
      skills: [
        { name: 'Git', icon: FaGitAlt, level: 85, color: '#F05032' },
        { name: 'Postman', icon: SiPostman, level: 80, color: '#FF6C37' },
        { name: 'IntelliJ IDEA', icon: SiIntellijidea, level: 85, color: '#000000' },
        // { name: 'VS Code', icon: SiVisualStudio, level: 90, color: '#007ACC' },
      ],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
    <section id="skills" className="section-padding bg-dark-500" ref={ref}>
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-400 to-purple-500 mx-auto rounded-full mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            Technologies and tools I work with to bring ideas to life
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-8"
        >
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              variants={itemVariants}
              className="glass-card p-6 rounded-2xl"
            >
              <h3 className="text-2xl font-bold mb-6 text-gray-100 flex items-center gap-3">
                <span className="w-2 h-8 bg-gradient-to-b from-primary-400 to-purple-500 rounded-full" />
                {category.title}
              </h3>

              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: catIndex * 0.1 + skillIndex * 0.1 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <skill.icon 
                          className="text-2xl" 
                          style={{ color: skill.color }}
                        />
                        <span className="text-gray-300 font-medium">{skill.name}</span>
                      </div>
                      <span className="text-primary-400 font-semibold">{skill.level}%</span>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="w-full bg-dark-300 rounded-full h-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: catIndex * 0.1 + skillIndex * 0.1 }}
                        className="h-full rounded-full"
                        style={{ 
                          background: `linear-gradient(90deg, ${skill.color}, ${skill.color}dd)`,
                          boxShadow: `0 0 10px ${skill.color}66`
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Skills Tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-12"
        >
          <h4 className="text-xl font-semibold text-center mb-6 text-gray-300">
            Other Technologies & Concepts
          </h4>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'RESTful APIs', 'JPA', 'Spring Security', 'Git/GitHub', 
              'Agile', 'OOP', 'Data Structures', 'Algorithms',
              'Problem Solving', 'Responsive Design', 'API Integration',
              'Version Control', 'Supabase', 'PostgreSQL'
            ].map((tag, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.9 + index * 0.05 }}
                whileHover={{ scale: 1.1 }}
                className="px-4 py-2 glass-card rounded-full text-sm text-gray-300 hover:bg-white/10 transition-all cursor-default"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills