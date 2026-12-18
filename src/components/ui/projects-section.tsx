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
    title: 'Kita Futsal',
    description:
      'Kita Futsal is a mini soccer field booking platform with real-time hourly schedules, Midtrans Snap checkout and automatic invoices. Four Go (Gin) services — users, fields, orders and payments — backed by PostgreSQL, Kafka events and a Redis cache, served through a Next.js front end.',
    link: 'https://kitafutsal.gondrii.web.id/',
    tech: ['Next.js', 'TailwindCSS', 'Golang', 'PostgreSQL', 'Kafka', 'Redis', 'Midtrans'],
    url: '/images/kitaFutsal.png',
  },
  {
    title: 'WarungGo',
    description:
      'WarungGo is a daily fresh-market grocery platform delivering produce picked at dawn in Lembang & Ciwidey. Five ASP.NET Core minimal-API services, one PostgreSQL database each, a shared Redis cache/session, RabbitMQ event bus, JWT Bearer auth, EF Core + Npgsql and Xendit payments.',
    link: 'https://warunggo.gondrii.web.id/',
    tech: ['ASP.NET Core', 'PostgreSQL', 'Redis', 'RabbitMQ', 'EF Core', 'JWT', 'Xendit'],
    url: '/images/warunggo.png',
  },
  {
    title: 'Desa Wisata Matangaji',
    description:
      'A smart homestay management platform for Desa Matangaji, Kabupaten Cirebon, built with Bapperida Kabupaten Cirebon as an undergraduate thesis project. Homestay catalog, anti-overbooking booking flow, owner/admin dashboard, reviews and a documented REST API, plus a Gemini-powered AI chatbot for tourism info and an interactive Leaflet GIS module (marker clustering, Haversine radius search, accessibility scoring from nearby attractions and road condition). Validated through black-box testing and UAT (89.33% usability score).',
    link: 'https://desawisata.designme.my.id/',
    tech: ['Laravel', 'PHP', 'MySQL', 'Leaflet GIS', 'Gemini AI'],
    url: '/images/desa-wisata.png',
  },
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
];