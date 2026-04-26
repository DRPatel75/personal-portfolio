import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FaLaptopCode } from 'react-icons/fa';

const Hero = () => {
  return (
    <div name="home" className="h-screen w-full flex flex-col justify-center px-4 md:px-8 max-w-7xl mx-auto pt-20">
      <div className="max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-brand-blue font-poppins text-lg md:text-xl mb-4 font-medium flex items-center gap-2"
        >
          <FaLaptopCode /> Welcome to my world!
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl sm:text-7xl font-bold font-poppins text-white"
        >
          Hi, I'm <span className="text-gradient">Divyakumar Patel</span>
        </motion.h1>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-4xl sm:text-6xl font-bold text-slate-400 mt-4"
        >
          Software Engineer & Data Analyst
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-slate-400 py-4 max-w-3xl text-lg md:text-xl font-inter leading-relaxed mt-4"
        >
          Building scalable web applications and turning data into actionable insights. 
          I specialize in responsive interfaces, backend logic, and machine learning models 
          that drive real-world impact.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 mt-8"
        >
          <Link to="projects" smooth duration={500} offset={-80} className="w-fit">
            <button className="text-white group border-2 border-transparent bg-gradient-to-r from-[var(--color-brand-blue)] to-[var(--color-brand-purple)] px-8 py-4 my-2 flex items-center rounded-lg font-semibold hover:shadow-[0_0_20px_rgba(139,92,246,0.5)] transition duration-300">
              View Projects
              <span className="group-hover:rotate-90 duration-300 ml-2">→</span>
            </button>
          </Link>
          
          <Link to="contact" smooth duration={500} offset={-80} className="w-fit">
            <button className="text-white px-8 py-4 my-2 flex items-center rounded-lg font-semibold glass border hover:bg-white/10 transition duration-300">
              Contact Me
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
