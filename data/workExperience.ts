// data/workExperience.ts
import { FaBriefcase, FaPython, FaDatabase, FaAws, FaReact, FaCode, FaServer } from 'react-icons/fa';
import { SiTypescript, SiNestjs, SiPostgresql, SiGraphql, SiNextdotjs, SiDocker, SiGithubactions, SiVuedotjs, SiDjango, SiMongodb } from 'react-icons/si';
import React from 'react';

export interface Skill {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface WorkExperience {
  company: string;
  position: string;
  duration: string;
  location?: string;
  year: number;
  description: string[];
  skills: Skill[];
  logo: string;
}

export const workExperiences: WorkExperience[] = [
  {
    company: "HatchWorks AI",
    position: "Senior AI Fullstack Developer",
    duration: "Jan 2022 – Jan 2026",
    location: "Atlanta, GA, USA",
    year: 2022,
    description: [
      "Developed full‑stack web and AI‑integrated applications serving 10,000+ concurrent users, improving system responsiveness and scalability by 30%.",
      "Built and integrated AI‑powered features including predictive analytics modules and intelligent automation systems, enhancing operational efficiency and decision-making speed by 35%.",
      "Designed and maintained backend services and RESTful APIs using Node.js and Python, reducing average data processing time by 25% while ensuring secure and reliable workflows.",
      "Optimized data pipelines and prepared datasets for AI models, increasing model accuracy by 20% and reducing training time by 40%.",
      "Collaborated in agile teams with designers, product managers, and QA engineers to deliver AI-enabled solutions, cutting project delivery cycles by 15% on average.",
      "Contributed to architecture planning and deployment strategies for enterprise AI applications, improving system scalability and reducing runtime errors by 30%.",
    ],
    skills: [
      { name: "React", icon: FaReact },
      { name: "Vue.js", icon: SiVuedotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Node.js", icon: FaServer },
      { name: "Python", icon: FaPython },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MongoDB", icon: SiMongodb },
      { name: "AWS", icon: FaAws },
      { name: "Docker", icon: SiDocker },
    ],
    logo: "https://hatchworks.com/",
  },
  {
    company: "AppsChopper",
    position: "AI Fullstack Developer",
    duration: "Jul 2020 – Nov 2022",
    location: "New York, USA",
    year: 2020,
    description: [
      "Developed scalable web applications using ReactJS, Vue.js, Node.js, Django, and Python, supporting complex business logic and high-volume user interactions.",
      "Designed and integrated AI-powered features including chatbots, cognitive computing modules, and predictive analytics pipelines, improving automation efficiency and user engagement by 30%.",
      "Built backend services and RESTful APIs with Node.js and Django, ensuring secure data handling and real-time integration with AI models.",
      "Connected AI modules to frontend applications, delivering dynamic dashboards and interactive user interfaces for data-driven insights.",
      "Implemented SQL and NoSQL database solutions, optimizing query performance and reducing data retrieval times by 25%.",
      "Participated in full software development lifecycle, from requirements gathering to deployment, increasing delivery speed of AI-enabled web solutions by 20%.",
    ],
    skills: [
      { name: "React", icon: FaReact },
      { name: "Vue.js", icon: SiVuedotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Node.js", icon: FaServer },
      { name: "Django", icon: SiDjango },
      { name: "Python", icon: FaPython },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MongoDB", icon: SiMongodb },
    ],
    logo: "https://www.appschopper.com/"
  },
  {
    company: "Computools",
    position: "Fullstack Developer",
    duration: "Apr 2018 – June 2020",
    location: "New York, USA",
    year: 2018,
    description: [
      "Developed and maintained full‑stack web applications using Node.js, Python, and Django, delivering scalable solutions for clients in finance, healthcare, retail, and consumer services.",
      "Implemented AI-driven features including predictive analytics, intelligent automation, and chatbot systems, enhancing decision-making and operational efficiency by 30%.",
      "Designed and optimized backend APIs and services, ensuring high performance, reliability, and seamless integration with frontend applications.",
      "Collaborated with product managers, designers, and QA teams in agile environments to deliver high-quality, client-focused software on time.",
      "Ensured security and compliance across enterprise applications, maintaining data integrity and meeting industry standards.",
      "Participated in architecture planning, development, testing, and deployment, contributing to the creation of maintainable and scalable software systems.",
    ],
    skills: [
      { name: "React", icon: FaReact },
      { name: "Vue.js", icon: SiVuedotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Node.js", icon: FaServer },
      { name: "Django", icon: SiDjango },
      { name: "Python", icon: FaPython },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MongoDB", icon: SiMongodb },
    ],
    logo: "https://computools.com/"
  }
];
