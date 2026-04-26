import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCertificate } from 'react-icons/fa';

const EducationCard = ({ program, institution, details, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="glass-card p-6 rounded-xl hover:-translate-y-2 transition-transform duration-300 mb-6 border-l-4 border-l-[var(--color-brand-blue)]"
  >
    <div className="flex items-center gap-4 mb-2">
      <div className="p-3 bg-[var(--color-brand-blue)]/20 rounded-lg text-[var(--color-brand-blue)]">
        <FaGraduationCap size={24} />
      </div>
      <div>
        <h3 className="text-xl font-bold text-white font-poppins">{program}</h3>
        <h4 className="text-[var(--color-brand-blue)] font-medium">{institution}</h4>
      </div>
    </div>
    <p className="text-slate-300 font-inter mt-4 pl-[4.5rem]">{details}</p>
  </motion.div>
);

const CertificationCard = ({ title, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="flex items-center gap-3 p-4 glass-card rounded-lg border border-white/5 hover:border-[var(--color-brand-purple)]/50 transition-colors"
  >
    <FaCertificate className="text-[var(--color-brand-purple)] text-xl shrink-0" />
    <span className="text-slate-200 font-medium font-inter">{title}</span>
  </motion.div>
);

const Education = () => {
  const educations = [
    {
      program: "BE in Computer Engineering",
      institution: "LDRP Institute of Technology and Research",
      details: "2024 – Present",
    },
    {
      program: "Diploma in Computer Engineering",
      institution: "VPMP Polytechnic",
      details: "Graduated with a GPA of 9.12.",
    }
  ];

  const certifications = [
    "Machine Learning (Stanford - Coursera)",
    "Neural Networks (Stanford - Cursera)",
    "Unsupervised Learning & Reinforcement Learning (Stanford - Cursera)"
  ];

  return (
    <div name="education" className="w-full text-slate-300 py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col justify-center w-full h-full">
        <div className="grid md:grid-cols-2 gap-12">

          {/* Education Section */}
          <div>
            <div className="pb-8">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-4xl font-bold inline border-b-4 border-[var(--color-brand-blue)] text-white font-poppins"
              >
                Education
              </motion.p>
            </div>
            <div className="mt-8">
              {educations.map((edu, index) => (
                <EducationCard
                  key={index}
                  program={edu.program}
                  institution={edu.institution}
                  details={edu.details}
                  delay={index * 0.2}
                />
              ))}
            </div>
          </div>

          {/* Certifications Section */}
          <div>
            <div className="pb-8">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-4xl font-bold inline border-b-4 border-[var(--color-brand-purple)] text-white font-poppins"
              >
                Certifications
              </motion.p>
            </div>
            <div className="mt-8 flex flex-col gap-4">
              {certifications.map((cert, index) => (
                <CertificationCard
                  key={index}
                  title={cert}
                  delay={index * 0.15}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Education;
