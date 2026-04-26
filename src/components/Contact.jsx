import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';

const Contact = () => {
  return (
    <div name="contact" className="w-full text-slate-300 py-20 px-4 md:px-8 bg-[#111827]/50">
      <div className="max-w-7xl mx-auto flex flex-col justify-center w-full h-full">
        <div className="pb-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold inline border-b-4 border-[var(--color-brand-blue)] text-white font-poppins"
          >
            Contact
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="py-4 text-lg"
          >
            Submit the form below or shoot me an email.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mt-8">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col gap-8 glass-card p-8 rounded-2xl"
          >
            <h3 className="text-3xl font-bold text-white font-poppins mb-4">Let's Connect</h3>

            <div className="flex items-center gap-6 group">
              <div className="w-12 h-12 glass rounded-full flex items-center justify-center group-hover:bg-[var(--color-brand-blue)] transition-colors">
                <FaEnvelope className="text-xl group-hover:text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium uppercase tracking-wider">Email</p>
                <a href="mailto:drpatel@gmail.com" className="text-lg font-medium text-white hover:text-[var(--color-brand-blue)] transition-colors">drpatel@gmail.com</a>
              </div>
            </div>

            <div className="flex items-center gap-6 group">
              <div className="w-12 h-12 glass rounded-full flex items-center justify-center group-hover:bg-[var(--color-brand-blue)] transition-colors">
                <FaPhone className="text-xl group-hover:text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium uppercase tracking-wider">Phone</p>
                <a href="tel:+919737060595" className="text-lg font-medium text-white hover:text-[var(--color-brand-blue)] transition-colors">+91 9737060595</a>
              </div>
            </div>

            <div className="flex items-center gap-6 group">
              <div className="w-12 h-12 glass rounded-full flex items-center justify-center group-hover:bg-[var(--color-brand-blue)] transition-colors">
                <FaMapMarkerAlt className="text-xl group-hover:text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium uppercase tracking-wider">Location</p>
                <p className="text-lg font-medium text-white">Gandhinagar, Gujarat</p>
              </div>
            </div>

            <div className="mt-6 flex gap-4">
              <a href="https://www.linkedin.com/in/drpatel3009/" target="_blank" rel="noreferrer" className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-[#0077b5] hover:text-white transition-all hover:-translate-y-1">
                <FaLinkedin size={24} />
              </a>
              <a href="https://github.com/DRPatel75" target="_blank" rel="noreferrer" className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-[#333] hover:text-white transition-all hover:-translate-y-1">
                <FaGithub size={24} />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <form action="https://formspree.io/f/xjgjzqvn" method="POST" className="flex flex-col gap-4 w-full h-full glass-card p-8 rounded-2xl">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="p-4 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-[var(--color-brand-blue)] transition-colors"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                className="p-4 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-[var(--color-brand-blue)] transition-colors"
              />
              <textarea
                name="message"
                rows="6"
                placeholder="Your Message..."
                required
                className="p-4 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-[var(--color-brand-blue)] transition-colors resize-none"
              ></textarea>

              <button className="text-white bg-gradient-to-r from-[var(--color-brand-blue)] to-[var(--color-brand-purple)] px-8 py-4 mt-4 rounded-lg font-bold uppercase tracking-widest hover:shadow-[0_0_20px_rgba(139,92,246,0.5)] transition duration-300 w-full md:w-auto self-start">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
