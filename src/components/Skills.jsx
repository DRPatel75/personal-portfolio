import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaLaptopCode, FaServer, FaDatabase, FaChartLine, FaTools, FaCogs } from 'react-icons/fa';

const SkillCategory = ({ title, icon: Icon, skills, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="glass-card p-6 rounded-xl hover:-translate-y-2 transition-transform duration-300"
  >
    <div className="flex items-center gap-3 mb-4">
      <Icon className="text-3xl text-[var(--color-brand-blue)]" />
      <h3 className="text-xl font-bold text-white font-poppins">{title}</h3>
    </div>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill, index) => (
        <span
          key={index}
          className="px-3 py-1 bg-white/10 rounded-full text-sm font-medium text-slate-300 border border-white/5 hover:bg-white/20 hover:text-white transition-colors"
        >
          {skill}
        </span>
      ))}
    </div>
  </motion.div>
);

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming",
      icon: FaCode,
      skills: ["Python", "JavaScript", "SQL"],
    },
    {
      title: "Frontend",
      icon: FaLaptopCode,
      skills: ["ReactJS", "HTML", "CSS", "Bootstrap", "Tailwind CSS"],
    },
    {
      title: "Backend",
      icon: FaServer,
      skills: ["Django", "Node.js", "Express.js", "PHP"],
    },
    {
      title: "Database",
      icon: FaDatabase,
      skills: ["MongoDB", "MySQL"],
    },
    {
      title: "Data Tools",
      icon: FaChartLine,
      skills: ["Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn"],
    },
    {
      title: "Tools & IDEs",
      icon: FaTools,
      skills: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Google Colab"],
    },
    {
      title: "Other Concepts",
      icon: FaCogs,
      skills: ["REST APIs", "Data Cleaning", "EDA", "Model Evaluation", "SDLC", "Debugging"],
    },
  ];

  return (
    <div name="skills" className="w-full text-slate-300 py-20 px-4 md:px-8 bg-[#111827]/50">
      <div className="max-w-7xl mx-auto flex flex-col justify-center w-full h-full">
        <div className="pb-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold inline border-b-4 border-[var(--color-brand-purple)] text-white font-poppins"
          >
            Skills
          </motion.p>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="py-4 text-lg"
          >
            These are the technologies and tools I've worked with.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <SkillCategory
              key={index}
              title={category.title}
              icon={category.icon}
              skills={category.skills}
              delay={0.1 * index}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
