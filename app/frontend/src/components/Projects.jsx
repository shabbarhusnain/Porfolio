import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, Github, Star, GitFork } from 'lucide-react';

const Projects = ({ data, githubUrl }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };
  
  return (
    <section id="projects" className="relative py-32 bg-gradient-to-b from-slate-950 to-slate-900 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>
      
      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        {/* Section header */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="mb-20 text-center"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 mb-6">
            <span className="text-cyan-400 font-mono text-sm">03</span>
            <span className="text-slate-400 text-sm">Projects</span>
          </motion.div>
          
          <motion.h2
            variants={itemVariants}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Featured Work
            </span>
          </motion.h2>
          
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-slate-400 max-w-3xl mx-auto"
          >
            A collection of projects showcasing AI-powered applications, mobile development, and full-stack solutions.
          </motion.p>
        </motion.div>
        
        {/* Projects grid */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="space-y-12"
        >
          {data?.map((project, index) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileHover={{ scale: 1.01 }}
              className="group relative"
            >
              <div className="relative p-8 sm:p-10 rounded-2xl bg-slate-900/50 backdrop-blur-sm border border-slate-800 hover:border-cyan-500/50 transition-all duration-500 overflow-hidden">
                {/* Hover gradient effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="flex flex-col lg:flex-row gap-8">
                    {/* Project number and meta */}
                    <div className="lg:w-1/4">
                      <div className="sticky top-8">
                        <div className="text-8xl font-bold text-slate-800 group-hover:text-cyan-900/50 transition-colors duration-500 mb-4">
                          {String(index + 1).padStart(2, '0')}
                        </div>
                        {project.featured && (
                          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 border border-cyan-500/30 mb-4">
                            <Star className="w-4 h-4 text-cyan-400" />
                            <span className="text-sm text-cyan-400 font-semibold">Featured</span>
                          </div>
                        )}
                        <p className="text-sm text-slate-500 font-mono">{project.period}</p>
                      </div>
                    </div>
                    
                    {/* Project content */}
                    <div className="lg:w-3/4">
                      {project.image && (
                        <div className="mb-6 rounded-lg overflow-hidden border-2 border-slate-800 group-hover:border-cyan-500/50 transition-all duration-500">
                          <img 
                            src={project.image} 
                            alt={project.title}
                            className="w-full h-auto object-cover"
                          />
                        </div>
                      )}
                      <h3 className="text-3xl sm:text-4xl font-bold text-slate-200 mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-lg text-emerald-400 mb-4 font-semibold">{project.subtitle}</p>
                      
                      <p className="text-slate-400 leading-relaxed mb-6">
                        {project.description}
                      </p>
                      
                      {/* Highlights */}
                      <ul className="space-y-2 mb-6">
                        {project.highlights.map((highlight, idx) => (
                          <motion.li
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                            transition={{ delay: index * 0.1 + idx * 0.05 }}
                            className="flex items-start gap-3 text-slate-400"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 flex-shrink-0" />
                            <span>{highlight}</span>
                          </motion.li>
                        ))}
                      </ul>
                      
                      {/* Tech stack */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tech.map((tech, idx) => (
                          <motion.span
                            key={idx}
                            whileHover={{ scale: 1.05 }}
                            className="px-3 py-1.5 text-sm rounded-lg bg-slate-800/70 text-slate-300 border border-slate-700/50 hover:border-cyan-500/50 hover:text-cyan-400 transition-all duration-200 font-mono"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                      
                      {/* Links */}
                      <div className="flex flex-wrap gap-4">
                        <motion.a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700 hover:border-cyan-500 text-slate-200 hover:text-cyan-400 font-semibold transition-all duration-300 group/btn"
                        >
                          <Github className="w-5 h-5" />
                          <span>View Code</span>
                          <ExternalLink className="w-4 h-4 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                        </motion.a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        {/* View more on GitHub */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <motion.a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-white font-semibold shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300"
          >
            <Github className="w-5 h-5" />
            <span>View All Projects on GitHub</span>
            <ExternalLink className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
