import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const ProjectCard = ({ project, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.2 }}
    className="glass-card rounded-xl overflow-hidden flex flex-col group"
  >
    <div className="h-48 bg-gradient-to-br from-[#1e293b] to-[#0f172a] relative overflow-hidden flex items-center justify-center border-b border-white/10">
      <div className="absolute inset-0 bg-[var(--color-brand-blue)]/5 group-hover:bg-[var(--color-brand-purple)]/10 transition-colors duration-500"></div>
      <h3 className="text-3xl font-bold text-white/20 uppercase tracking-widest group-hover:scale-110 transition-transform duration-500">
        {project.title}
      </h3>
    </div>

    <div className="p-6 flex flex-col flex-grow">
      <h3 className="text-2xl font-bold text-white font-poppins mb-2">{project.title}</h3>
      <p className="text-[var(--color-brand-blue)] font-medium text-sm mb-4">{project.subtitle}</p>
      <p className="text-slate-300 font-inter mb-6 flex-grow">{project.description}</p>

      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.map((tech, i) => (
          <span key={i} className="text-xs px-2 py-1 bg-white/5 rounded-md text-slate-400 border border-white/5 font-medium">
            {tech}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-4 mt-auto">
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 text-sm font-medium text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors duration-300"
        >
          <FaGithub /> Code
        </a>
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-sm font-medium text-white bg-gradient-to-r from-[var(--color-brand-blue)] to-[var(--color-brand-purple)] hover:shadow-[0_0_15px_rgba(139,92,246,0.5)] px-4 py-2 rounded-lg transition-all duration-300"
          >
            <FaExternalLinkAlt /> Live Demo
          </a>
        )}
      </div>
    </div>
  </motion.div>
);

const Projects = () => {
  const projects = [
    {
      title: "FinTrack",
      subtitle: "Personal Finance Tracker",
      description: "A full-stack finance tracking web application featuring income and expense tracking, an intuitive dashboard, and real-time balance calculations.",
      tech: ["React", "Node.js", "Express", "MongoDB", "Chart.js"],
      github: "https://github.com/DRPatel75/fin-tracking", // Replace with real link
      demo: "https://github.com/DRPatel75/fin-tracking"
    },
    {
      title: "Portfolio",
      subtitle: "Personal Portfolio Website",
      description: "A fully responsive, modern portfolio website showcasing my skills, projects, and professional journey with smooth animations and glassmorphism UI.",
      tech: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
      github: "https://github.com/DRPatel75/", // Replace with real link
      demo: "https://github.com/DRPatel75/"
    }
  ];

  return (
    <div name="projects" className="w-full text-slate-300 py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col justify-center w-full h-full">
        <div className="pb-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold inline border-b-4 border-[var(--color-brand-blue)] text-white font-poppins"
          >
            Projects
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="py-4 text-lg"
          >
            Check out some of my recent work.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
