import React from 'react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="w-full bg-[#0a0f1c] py-8 text-slate-400 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-4">

        <div className="font-poppins flex flex-col items-center md:items-start">
          <h2 className="text-2xl font-bold text-white mb-1">Divyakumar Patel</h2>
          <p className="text-sm">Software Engineer & Data Analyst</p>
        </div>

        <div className="flex items-center gap-6">
          <a href="https://www.linkedin.com/in/drpatel3009/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors duration-300">
            <FaLinkedin size={24} />
          </a>
          <a href="https://github.com/DRPatel75" target="_blank" rel="noreferrer" className="hover:text-white transition-colors duration-300">
            <FaGithub size={24} />
          </a>
        </div>

        <div className="text-sm font-inter">
          <p>&copy; {new Date().getFullYear()} Divyakumar Patel. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
