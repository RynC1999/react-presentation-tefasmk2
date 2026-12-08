import php from '../assets/logos/php.svg';
import javascript from '../assets/logos/javascript.svg';
import typescript from '../assets/logos/typescript-icon.svg';
import node from '../assets/logos/nodejs-devicon.svg';
import bun from '../assets/logos/bun.svg';
import laravel from '../assets/logos/laravel.svg';
import express from '../assets/logos/express.svg';
import react from '../assets/logos/react.svg';
import next from '../assets/logos/nextjs-icon.svg';
import tailwind from '../assets/logos/tailwindcss-icon.svg';
import mysql from '../assets/logos/mysql-icon.svg';
import pinecone from '../assets/logos/pinecone-icon.svg';
import mongodb from '../assets/logos/mongodb-icon.svg';
import qdrant from '../assets/logos/qdrant-icon.svg';
import redis from '../assets/logos/redis.svg';
import hermes from '../assets/logos/hermes-agent.svg';
import claude from '../assets/logos/claude-icon.svg';
import gemini from '../assets/logos/google-gemini.svg';
import gpt from '../assets/logos/openai-icon.svg';
import docker from '../assets/logos/docker-icon.svg';
import photo from '../ryan_portrait.png';

export const speaker = {
  name: 'Ryan Christian',
  photo,
  fileName: 'ryan_christian.png',
  role: 'Head Developer @ Webby Digital',
  tagline: ['Full Stack Developer', 'Tech Enthusiast'],
  stack: [
    { cat: 'Language', items: [{ name: 'PHP', src: php }, { name: 'JavaScript', src: javascript }, { name: 'TypeScript', src: typescript }] },
    { cat: 'Backend', items: [{ name: 'Laravel', src: laravel }, { name: 'Node.js', src: node }, { name: 'Express', src: express }, { name: 'Bun', src: bun }] },
    { cat: 'Frontend', items: [{ name: 'React', src: react }, { name: 'Next.js', src: next }, { name: 'Tailwind CSS', src: tailwind }] },
    { cat: 'Database', items: [{ name: 'MySQL', src: mysql }, { name: 'MongoDB', src: mongodb }] },
    { cat: 'Vector Database', items: [{ name: 'Pinecone', src: pinecone }, { name: 'Qdrant', src: qdrant }] },
    { cat: 'Cache', items: [{ name: 'Redis', src: redis }] },
    { cat: 'DevOps', items: [{ name: 'Docker', src: docker }] },
    { cat: 'AI Agent', items: [{ name: 'Hermes', src: hermes }, { name: 'Claude', src: claude }, { name: 'Gemini', src: gemini }, { name: 'GPT', src: gpt }] },
  ],
  contacts: [
    { icon: 'web', value: 'ryanchristiann.com' },
    { icon: 'email', value: 'ryanchristian1999@gmail.com' },
    { icon: 'github', value: 'github.com/RynC1999' },
  ],
  experience: '9+ Years Experience',
  notes:
    'Perkenalan singkat (30–45 detik): siapa saya, apa yang saya kerjakan, dan kaitannya dengan topik hari ini — AI dan teknologi yang kita pakai membangun aplikasi.',
};
