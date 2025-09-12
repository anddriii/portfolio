import { HoverEffect } from './card-hover-effect';

export default function ProjectsSection() {
  return (
    <div
      className='mt-20 md:mt-40 max-w-screen-xl px-6 md:px-10 mx-auto'
      id='projects'
    >
      <h1
        className='text-3xl md:text-4xl text-center font-semibold tracking-wide underline underline-offset-8 decoration-cyan-400'
        data-aos='fade'
      >
        Projects
      </h1>

      <div
        className='mt-10 flex flex-col lg:flex-row gap-10 lg:gap-20'
        data-aos='fade-up'
      >
        <HoverEffect items={projects} />
      </div>
    </div>
  );
}

export const projects = [
  {
    title: 'Kita Recipes',
    description:
      'Kita Recipes is a web platform designed for sharing and discovering food recipes.',
    link: 'https://github.com/anddriii/Kita-Recipes-Laravel.git',
    tech: ['React', 'TailwindCSS', 'MySQL', 'Laravel', 'Filament'],
    url: '/images/kita-recipes.png',
  },
  {
    title: 'Pusdatin',
    description:
      'The Pusdatin Information System is designed to help village governments manage and fill out various village data forms through a centralized platform that is fast and efficient.',
    link: 'https://pusdatin.cirebonkab.go.id/',
    tech: ['TailwindCSS', 'MySQL', 'PHP'],
    url: '/images/pusdatin.png',
  },
  {
    title: 'Adcom',
    description:
      'Adcom is a modern web platform built for our campus Android Community, designed to showcase organizational structures, yearly activities, projects, blogs, and galleries. It provides a clean, responsive interface powered by Laravel and React for seamless browsing and engagement.',
    link: 'https://adcom.web.id/',
    tech: ['React', 'TailwindCSS', 'MySQL', 'PHP', 'Laravel', 'Filament'],
    url: '/images/adcom.png',
  },
  {
    title: 'Kita Futsal',
    description:
      'Kita Futsal is a mini soccer field booking website that makes it easy for players to choose schedules, check prices, and complete payments online. Convenient, fast, and accessible anytime.',
    link: 'https://github.com/anddriii/kita-futsal.git',
    tech: ['React', 'TailwindCSS', 'PostgreSQL', 'Golang', 'Kafka', 'Midtrans'],
    url: '/images/kitaFutsal.png',
  },
  
];
