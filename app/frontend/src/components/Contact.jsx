import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Send, Mail, MapPin, Github, Linkedin, MessageCircle } from 'lucide-react';

const Contact = ({ email }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };
  
  return (
    <section id="contact" className="relative py-32 bg-slate-900 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(16,185,129,0.1),transparent_40%)]" />
      
      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="mb-20 text-center"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 mb-6">
            <span className="text-emerald-400 font-mono text-sm">04</span>
            <span className="text-slate-400 text-sm">Contact</span>
          </motion.div>
          
          <motion.h2
            variants={itemVariants}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Get In Touch
            </span>
          </motion.h2>
          
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed"
          >
            Have a project in mind or just want to say hello? I'd love to hear from you.
          </motion.p>
        </motion.div>
        
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-3 gap-12"
        >
          {/* Contact Info */}
          <motion.div variants={itemVariants} className="space-y-8">
            <h3 className="text-3xl font-bold text-slate-200">Contact Information</h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700"><Mail className="w-6 h-6 text-emerald-400" /></div>
                <div>
                  <p className="text-slate-400">Email</p>
                  <a href={`mailto:${email}`} className="text-lg text-slate-200 hover:text-emerald-400 transition-colors">{email}</a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700"><MapPin className="w-6 h-6 text-emerald-400" /></div>
                <div>
                  <p className="text-slate-400">Location</p>
                  <p className="text-lg text-slate-200">Chiniot, Punjab, Pakistan</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700"><MessageCircle className="w-6 h-6 text-emerald-400" /></div>
                <div>
                  <p className="text-slate-400">WhatsApp</p>
                  <a href="https://wa.me/923441162115" target="_blank" rel="noopener noreferrer" className="text-lg text-slate-200 hover:text-emerald-400 transition-colors">+92 344 1162115</a>
                </div>
              </div>
              <div className="pt-4">
                <h4 className="text-xl font-semibold text-slate-300 mb-4">Connect on Social</h4>
                <div className="flex gap-4">
                  <motion.a
                    href="https://github.com/shabbarhusnain" target="_blank" rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -3 }}
                    className="p-3 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-emerald-500/50"
                  >
                    <Github className="w-6 h-6 text-emerald-400" />
                  </motion.a>
                  <motion.a
                    href="https://linkedin.com/in/shabbar-dev" target="_blank" rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -3 }}
                    className="p-3 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-emerald-500/50"
                  >
                    <Linkedin className="w-6 h-6 text-emerald-400" />
                  </motion.a>
                  <motion.a
                    href="https://wa.me/923441162115" target="_blank" rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -3 }}
                    className="p-3 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-emerald-500/50"
                  >
                    <MessageCircle className="w-6 h-6 text-emerald-400" />
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Contact Form */}
          <motion.div variants={itemVariants} className="lg:col-span-2 flex flex-col items-center justify-center text-center p-8 rounded-2xl bg-slate-900/50 backdrop-blur-sm border border-slate-800">
            <h3 className="text-2xl font-bold text-slate-200 mb-4">Let's build something great together.</h3>
            <p className="text-slate-400 mb-8">Feel free to reach out if you're looking for a developer, have a question, or just want to connect.</p>
            <motion.a
              href={`mailto:${email}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 text-white font-semibold shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300"
            >
              <Send className="w-6 h-6" />
              <span>Send a Message</span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
