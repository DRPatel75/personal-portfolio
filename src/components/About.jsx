import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div name="about" className="w-full text-slate-300 py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col justify-center w-full h-full">
        <div className="pb-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold inline border-b-4 border-[var(--color-brand-blue)] text-white font-poppins"
          >
            About Me
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-3xl sm:text-4xl font-bold text-white font-poppins"
          >
            <p>Hi. I'm <span className="text-gradient">Divyakumar</span>, nice to meet you. Please take a look around.</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg leading-relaxed font-inter"
          >
            <p className="mb-4">
              I am a passionate Software Engineer and Data Analyst with a strong background in developing scalable, full-stack applications. 
              My journey involves working seamlessly across both frontend and backend technologies to produce cohesive and responsive user experiences.
            </p>
            <p>
              Beyond web development, I have a deep interest in Machine Learning, problem-solving, and transforming raw data into meaningful insights. 
              Whether it's building interactive dashboards, cleaning datasets, or architecting robust backend systems, I strive for excellence and elegant solutions.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;
