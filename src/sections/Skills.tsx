import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

const Skills = () => {
  const { skills } = portfolioData;

  const SkillCategory = ({ title, skillsList }: { title: string, skillsList: any[] }) => (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass p-8 rounded-3xl space-y-6 hover:border-primary/50 transition-all"
    >
      <h3 className="text-2xl font-bold mb-6">{title}</h3>
      <div className="space-y-6">
        {skillsList.map((skill) => (
          <div key={skill.name} className="space-y-2">
            <div className="flex justify-between text-sm font-medium">
              <span>{skill.name}</span>
              <span className="text-primary">{skill.percentage}%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.percentage}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 }}
                className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <section id="skills" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-4xl font-bold">My <span className="text-primary">Skills</span></h2>
        <p className="text-text-muted max-w-2xl mx-auto">
          My technical toolkit across frontend, backend, and professional design tools.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <SkillCategory title="Frontend" skillsList={skills.frontend} />
        <SkillCategory title="Backend" skillsList={skills.backend} />
        <SkillCategory title="Tools" skillsList={skills.tools} />
      </div>
    </section>
  );
};

export default Skills;
