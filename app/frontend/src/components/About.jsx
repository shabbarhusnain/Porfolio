import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code2, Database, Brain, Smartphone, Trophy, Globe, LayoutDashboard, Search, Wand, BarChart3, Code, Download } from 'lucide-react';

const About = ({ data }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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
  
  const skillCategories = data?.skills ? Object.entries(data.skills).map(([category, skills], index) => {
    const icons = [Code2, Brain, Globe, Smartphone, Database, Trophy];
    const Icon = icons[index % icons.length];
    return { category, skills, Icon };
  }) : [];

  const serviceIcons = {
    LayoutDashboard,
    Search,
    Wand,
    BarChart3,
    Database,
    Code
  };
  
  return (
    <section id="about" className="relative py-32 bg-slate-950 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(6,182,212,0.05),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(16,185,129,0.05),transparent_50%)]" />
      
      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        {/* Section header */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="mb-20 text-center"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 mb-6">
            <span className="text-cyan-400 font-mono text-sm">02</span>
            <span className="text-slate-400 text-sm">About & Skills</span>
          </motion.div>
          
          <motion.h2
            variants={itemVariants}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Crafting Solutions
            </span>
          </motion.h2>
          
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed"
          >
            {data?.personal?.bio}
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <motion.a
            href="/Shabbar_Husnain_Resume.pdf"
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-white font-semibold shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300"
          >
            <Download className="w-5 h-5" />
            <span>Download Resume</span>
          </motion.a>
        </motion.div>
        
        {/* Skills grid */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories?.map(({ category, skills, Icon }, index) => (
            <motion.div
              key={category}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative p-8 rounded-2xl bg-slate-900/50 backdrop-blur-sm border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 overflow-hidden"
            >
              {/* Hover gradient effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/10 to-emerald-500/10 border border-cyan-500/20 group-hover:border-cyan-500/50 transition-colors duration-300">
                    <Icon className="w-6 h-6 text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-200 group-hover:text-cyan-400 transition-colors duration-300">
                    {category}
                  </h3>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skillIndex}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                      transition={{ delay: index * 0.1 + skillIndex * 0.05 }}
                      whileHover={{ scale: 1.1 }}
                      className="px-3 py-1.5 text-sm rounded-lg bg-slate-800/70 text-slate-300 border border-slate-700/50 hover:border-cyan-500/50 hover:text-cyan-400 transition-all duration-200 cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        {/* Services Section */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="mt-24"
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h3 className="text-4xl sm:text-5xl font-bold text-slate-200 mb-4">What I Offer</h3>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Leveraging data to provide valuable insights and solutions for your business.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data?.services?.map((service, index) => {
              const ServiceIcon = serviceIcons[service.icon] || Code;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="group relative p-8 rounded-2xl bg-slate-900/50 backdrop-blur-sm border border-slate-800 hover:border-emerald-500/50 transition-all duration-300"
                >
                  <div className="absolute -top-4 -left-4 w-16 h-16 bg-emerald-500/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative z-10">
                    <div className="p-4 inline-block rounded-xl bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 mb-6">
                      <ServiceIcon className="w-8 h-8 text-emerald-400" />
                    </div>
                    <h4 className="text-2xl font-bold text-slate-200 mb-3">
                      {service.title}
                    </h4>
                    <p className="text-slate-400 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Education & Certifications */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* Education */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-3xl font-bold text-slate-200 mb-8 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              Education
            </h3>
            {data?.education?.map((edu, index) => (
              <motion.div
                key={index}
                whileHover={{ x: 8 }}
                className="p-6 rounded-xl bg-slate-900/50 backdrop-blur-sm border border-slate-800 hover:border-cyan-500/50 transition-all duration-300"
              >
                <h4 className="text-xl font-semibold text-cyan-400 mb-2">{edu.degree}</h4>
                <p className="text-slate-300 mb-1">{edu.institution}</p>
                <p className="text-sm text-slate-500 mb-3">{edu.period}</p>
                {edu.gpa && (
                  <p className="text-sm text-emerald-400 font-semibold">{edu.gpa}</p>
                )}
              </motion.div>
            ))}
          </motion.div>
          
          {/* Certifications */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-3xl font-bold text-slate-200 mb-8 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Certifications
            </h3>
            <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar">
              {data?.certifications?.map((cert, index) => {
                const Wrapper = cert.url ? 'a' : 'div';
                return (
                  <Wrapper
                    key={index}
                    href={cert.url}
                    target={cert.url ? "_blank" : undefined}
                    rel={cert.url ? "noopener noreferrer" : undefined}
                  >
                    <motion.div
                      whileHover={{ x: cert.url ? 8 : 0 }}
                      className="p-4 rounded-xl bg-slate-900/50 backdrop-blur-sm border border-slate-800 hover:border-emerald-500/50 transition-all duration-300"
                    >
                      <h4 className="text-lg font-semibold text-emerald-400 mb-1">{cert.title}</h4>
                      <p className="text-sm text-slate-400">{cert.issuer}</p>
                      <p className="text-xs text-slate-500 mt-1">{cert.date}</p>
                    </motion.div>
                  </Wrapper>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
        
        {/* Achievements */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="mt-24"
        >
          <motion.div variants={itemVariants}>
            <h3 className="text-3xl font-bold text-slate-200 mb-8 flex items-center gap-3">
              <Trophy className="w-7 h-7 text-cyan-400" />
              Achievements
            </h3>
            <ul className="space-y-4">
              {data?.achievements?.map((achievement, index) => (
                <motion.li key={index} whileHover={{ x: 8 }} className="flex items-start gap-4 p-4 rounded-xl bg-slate-900/50 backdrop-blur-sm border border-slate-800 hover:border-cyan-500/50 transition-all duration-300">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 mt-2 flex-shrink-0" />
                  <p className="text-slate-300">{achievement}</p>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
      
      <style jsx="true">{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.5);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(6, 182, 212, 0.3);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(6, 182, 212, 0.5);
        }
      `}</style>
    </section>
  );
};

export default About;
