import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase } from 'react-icons/fa';

const ExperienceCard = ({ exp, index }) => (
  <motion.div
    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: 0.2 }}
    className={`relative flex items-center justify-between md:justify-normal w-full group ${
      index % 2 === 0 ? "md:flex-row-reverse" : ""
    }`}
  >
    {/* Timeline Center Line Elements */}
    <div className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-[var(--color-dark-surface)] border-4 border-[var(--color-brand-blue)] absolute left-1/2 -translate-x-1/2 z-10">
      <FaBriefcase className="text-white text-sm" />
    </div>

    {/* Content Card */}
    <div className={`w-full md:w-5/12 ${index % 2 === 0 ? "text-left md:text-right md:pr-12" : "text-left md:pl-12"}`}>
      <div className="glass-card p-6 rounded-xl hover:-translate-y-1 transition-transform duration-300 relative">
        <h3 className="text-2xl font-bold text-white font-poppins">{exp.role}</h3>
        <h4 className="text-lg text-[var(--color-brand-purple)] font-semibold mt-1 mb-2">{exp.company}</h4>
        <ul className={`text-slate-300 font-inter space-y-2 list-disc ${index % 2 === 0 ? "md:list-inside md:text-right" : "list-inside"}`}>
          {exp.details.map((detail, i) => (
            <li key={i} className={index % 2 === 0 ? "md:ml-auto" : ""}>{detail}</li>
          ))}
        </ul>
      </div>
    </div>
  </motion.div>
);

const Experience = () => {
  const experiences = [
    {
      company: "BrainyBeam Technologies",
      role: "Python & Django Developer Intern",
      details: [
        "Focused on backend development and writing scalable logic.",
        "Built and maintained database-driven systems and workflows.",
        "Optimized database queries and API response times."
      ]
    },
    {
      company: "STYPIX Technologies",
      role: "React JS Developer Intern",
      details: [
        "Built reusable UI components for modern web applications.",
        "Improved frontend performance and managed state across the app.",
        "Integrated dynamic REST APIs to power responsive data fetching."
      ]
    }
  ];

  return (
    <div name="experience" className="w-full text-slate-300 py-20 px-4 md:px-8 bg-[#111827]/50">
      <div className="max-w-7xl mx-auto flex flex-col justify-center w-full h-full">
        <div className="pb-12 text-center md:text-left">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold inline border-b-4 border-[var(--color-brand-purple)] text-white font-poppins"
          >
            Experience
          </motion.p>
        </div>

        <div className="relative wrap overflow-hidden p-4 h-full">
          {/* Vertical Line */}
          <div className="hidden md:block absolute border-l-2 border-white/20 h-full left-1/2 -translate-x-1/2 top-0"></div>

          <div className="flex flex-col gap-12">
            {experiences.map((exp, index) => (
              <ExperienceCard key={index} exp={exp} index={index} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
