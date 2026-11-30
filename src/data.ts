export const profile = {
  name: 'Chava Rohan Vasudeva',
  shortName: 'Rohan Vasudeva',
  title: 'AI / Software Engineer',
  location: 'Guntur, Andhra Pradesh',
  email: 'vasudeva7210@gmail.com',
  phone: '+91 94949 68680',
  linkedin: 'https://www.linkedin.com/in/rohan-vasudeva-chava/',
  github: 'https://github.com/rohanvasudeva',
  summary:
    'Building ML-powered applications and intelligent systems with Python, React, FastAPI, and modern LLMs — seeking an entry-level Software/AI Engineer role.',
}

export const experience = [
  {
    role: 'AI Intern',
    company: 'GradientFlow AI Pte. Ltd.',
    period: 'Sep 2026 – Present',
    points: [
      'Tested the beta-stage website of an AI-powered voice agent workflow generation platform.',
      'Assisted in identifying and fixing bugs across the product surface.',
    ],
  },
  {
    role: 'AI Intern',
    company: 'SmartBridge Pte. Ltd.',
    period: 'Jun 2026 – Jul 2026',
    points: [
      'Built an ML-based crop recommendation system with Python, Pandas, and Scikit-learn on 5,000+ agricultural records.',
      'Developed preprocessing pipelines, optimized model parameters, and deployed via Flask APIs.',
    ],
  },
]

export const projects = [
  {
    title: 'BIS AI Assistant',
    subtitle: 'Intelligent assistant for Indian Standards & BIS services',
    tags: ['RAG', 'FastAPI', 'FAISS', 'LLMs', 'Multilingual'],
    highlights: [
      'End-to-end RAG pipeline over 41,476+ verified BIS document chunks with BGE-M3 embeddings in FAISS.',
      'Hybrid retrieval with BM25, RRF, and Cross-Encoder reranking for higher precision.',
      'Grounded Gemini/OpenAI responses with citation validation and evidence-based guardrails.',
      'Supports English, Hindi, Telugu, and Hinglish — 56/56 automated tests passed.',
      'Domain workflows for certification, hallmarking, laboratory discovery, and consumer complaints.',
    ],
  },
  {
    title: 'Multi-Turn Streaming AI Chatbot',
    subtitle: 'Full-stack conversational AI with persistent sessions',
    tags: ['React', 'FastAPI', 'PostgreSQL', 'Docker', 'AWS'],
    highlights: [
      'Full-stack multi-turn chatbot with React and FastAPI — persistent sessions and real-time streaming.',
      'REST APIs for session/message management with PostgreSQL and Groq context-aware replies.',
      'Docker Compose deployment with Nginx reverse proxy and security-group hardening on AWS EC2.',
    ],
  },
]

export const education = {
  degree: 'B.Tech in Artificial Intelligence and Machine Learning',
  school: "Vignan's Lara Institute of Technology and Science",
  period: '2024 – 2027',
  cgpa: '7.96',
}

export const skills = {
  Programming: ['Python', 'Java', 'C'],
  Web: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
  Backend: ['FastAPI', 'Flask', 'Node.js', 'Express.js'],
  Databases: ['MySQL', 'MongoDB', 'PostgreSQL'],
  'AI / ML': [
    'Machine Learning',
    'TensorFlow',
    'OpenCV',
    'MediaPipe',
    'NLP',
    'LLMs',
    'Embeddings',
    'Prompt Engineering',
  ],
  RAG: ['BM25', 'BGE-M3', 'RRF', 'Cross-Encoder Reranking', 'LLM Guardrails'],
  Core: ['DSA', 'OOP', 'DBMS'],
  Tools: ['Git', 'GitHub', 'VS Code'],
}

export const certifications = [
  'Coursera — Fundamentals of Building AI Agents',
  'LinkedIn — AI for Cybersecurity',
  'Simplilearn — Machine Learning using Python',
  'NPTEL — Programming, Data Structures and Algorithms using Python',
]

export const navLinks = [
  { href: '#work', label: 'Work' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]
