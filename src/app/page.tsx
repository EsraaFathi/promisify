'use client';

import React, { useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import FloatingOrbs from './components/FloatingOrbs';
import Chatbot from './components/Chatbot';
import { useLanguage } from './contexts/LanguageContext';

export default function Home() {
  const { t } = useLanguage();

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-12');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.scroll-reveal').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="relative min-h-screen">
      <FloatingOrbs />
      <Navbar />
      <Chatbot />

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="max-w-7xl mx-auto text-center z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 opacity-0 translate-y-12 transition-all duration-1000 scroll-reveal">
            {t('hero.title')}
            <br />
            <span className="gradient-text">{t('hero.subtitle')}</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto opacity-0 translate-y-12 transition-all duration-1000 delay-150 scroll-reveal">
            {t('hero.description')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 translate-y-12 transition-all duration-1000 delay-300 scroll-reveal">
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg shadow-purple-500/30 hover:shadow-xl hover:shadow-purple-500/50 hover:-translate-y-1 transition-all duration-300">
              {t('hero.cta')}
            </button>
            <button className="bg-white/5 backdrop-blur-md border border-white/10 px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all duration-300">
              {t('hero.learn')}
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="relative py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 opacity-0 translate-y-12 transition-all duration-1000 scroll-reveal">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 gradient-text">
              {t('services.title')}
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              {t('services.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Web Development */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 opacity-0 translate-y-12 transition-all duration-700 scroll-reveal hover:-translate-y-4 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/40 group">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:gradient-text transition-all duration-300">{t('services.web.title')}</h3>
              <p className="text-gray-400">{t('services.web.desc')}</p>
            </div>

            {/* Mobile Apps */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 opacity-0 translate-y-12 transition-all duration-700 delay-100 scroll-reveal hover:-translate-y-4 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/40 group">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:gradient-text transition-all duration-300">{t('services.mobile.title')}</h3>
              <p className="text-gray-400">{t('services.mobile.desc')}</p>
            </div>

            {/* Smart Systems */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 opacity-0 translate-y-12 transition-all duration-700 delay-200 scroll-reveal hover:-translate-y-4 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/40 group">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:gradient-text transition-all duration-300">{t('services.smart.title')}</h3>
              <p className="text-gray-400">{t('services.smart.desc')}</p>
            </div>

            {/* ERP Systems */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 opacity-0 translate-y-12 transition-all duration-700 delay-300 scroll-reveal hover:-translate-y-4 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/40 group">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:gradient-text transition-all duration-300">{t('services.erp.title')}</h3>
              <p className="text-gray-400">{t('services.erp.desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 opacity-0 translate-y-12 transition-all duration-1000 scroll-reveal">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 gradient-text">
              {t('projects.title')}
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              {t('projects.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProjectCard
              title="E-Commerce Platform"
              description="Modern online shopping experience with AI recommendations"
              tags={['React', 'Node.js', 'AI']}
              gradient="from-purple-600 to-pink-600"
              delay="0"
            />
            <ProjectCard
              title="Healthcare Mobile App"
              description="Telemedicine solution connecting patients with doctors"
              tags={['React Native', 'Firebase']}
              gradient="from-blue-600 to-cyan-600"
              delay="100"
            />
            <ProjectCard
              title="Smart Home IoT System"
              description="Intelligent home automation with voice control"
              tags={['IoT', 'Python', 'AWS']}
              gradient="from-green-600 to-emerald-600"
              delay="200"
            />
            <ProjectCard
              title="Enterprise ERP Solution"
              description="Complete business management system for manufacturing"
              tags={['Java', 'Oracle', 'Angular']}
              gradient="from-orange-600 to-red-600"
              delay="300"
            />
            <ProjectCard
              title="Digital Banking App"
              description="Secure mobile banking with biometric authentication"
              tags={['Flutter', 'Blockchain']}
              gradient="from-indigo-600 to-purple-600"
              delay="400"
            />
            <ProjectCard
              title="Online Learning Platform"
              description="Interactive e-learning with live classes and AI tutoring"
              tags={['Next.js', 'WebRTC', 'ML']}
              gradient="from-pink-600 to-rose-600"
              delay="500"
            />
          </div>
        </div>
      </section>

      {/* About/Stats Section */}
      <section id="about" className="relative py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 opacity-0 translate-y-12 transition-all duration-1000 scroll-reveal">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 gradient-text">
              {t('about.title')}
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              {t('about.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCard number="10+" label={t('about.experience')} delay="0" />
            <StatCard number="500+" label={t('about.projects')} delay="100" />
            <StatCard number="300+" label={t('about.clients')} delay="200" />
            <StatCard number="50+" label={t('about.team')} delay="300" />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-32 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20 opacity-0 translate-y-12 transition-all duration-1000 scroll-reveal">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 gradient-text">
              {t('contact.title')}
            </h2>
            <p className="text-xl text-gray-300">
              {t('contact.subtitle')}
            </p>
          </div>

          <form className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 opacity-0 translate-y-12 transition-all duration-1000 scroll-reveal">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <input
                type="text"
                placeholder={t('contact.name')}
                className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
              />
              <input
                type="email"
                placeholder={t('contact.email')}
                className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
            <textarea
              rows={6}
              placeholder={t('contact.message')}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors mb-6"
            ></textarea>
            <button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg shadow-purple-500/30 hover:shadow-xl hover:shadow-purple-500/50 hover:-translate-y-1 transition-all duration-300">
              {t('contact.send')}
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-2xl font-bold gradient-text mb-4">Promisify</h3>
          <p className="text-gray-400 mb-6">{t('footer.company')}</p>
          <p className="text-gray-500 text-sm">
            © 2024 Promisify. {t('footer.rights')}
          </p>
        </div>
      </footer>
    </main>
  );
}

// Project Card Component with 3D Tilt Effect
function ProjectCard({
  title,
  description,
  tags,
  gradient,
  delay
}: {
  title: string;
  description: string;
  tags: string[];
  gradient: string;
  delay: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
    };

    const handleMouseLeave = () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
    };

    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className={`bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl overflow-hidden opacity-0 translate-y-12 transition-all duration-700 delay-[${delay}ms] scroll-reveal group cursor-pointer`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Image Container with Gradient Overlay */}
      <div className="relative h-64 overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-80`}></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-6xl font-bold text-white/20">
            {title.charAt(0)}
          </div>
        </div>

        {/* Animated Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
          <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm py-2 px-6 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
            {t('projects.view')}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-2xl font-bold mb-3 group-hover:gradient-text transition-all duration-300">
          {title}
        </h3>
        <p className="text-gray-400 mb-4 line-clamp-2">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-gray-300 group-hover:border-purple-500/50 transition-colors duration-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Shine Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
      </div>
    </div>
  );
}

// Stat Card Component
function StatCard({ number, label, delay }: { number: string; label: string; delay: string }) {
  return (
    <div
      className={`bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 text-center opacity-0 translate-y-12 transition-all duration-700 delay-[${delay}ms] scroll-reveal hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
        {number}
      </div>
      <div className="text-gray-400 text-sm md:text-base">
        {label}
      </div>
    </div>
  );
}
