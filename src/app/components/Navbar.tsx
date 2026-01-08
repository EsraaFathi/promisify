'use client';

import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Navbar() {
    const { language, setLanguage, t } = useLanguage();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMenuOpen(false);
        }
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/5 backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <h1 className="text-2xl font-bold gradient-text">Promisify</h1>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <button
                            onClick={() => scrollToSection('home')}
                            className="text-gray-300 hover:text-white transition-colors duration-300"
                        >
                            {t('nav.home')}
                        </button>
                        <button
                            onClick={() => scrollToSection('services')}
                            className="text-gray-300 hover:text-white transition-colors duration-300"
                        >
                            {t('nav.services')}
                        </button>
                        <button
                            onClick={() => scrollToSection('projects')}
                            className="text-gray-300 hover:text-white transition-colors duration-300"
                        >
                            {t('nav.projects')}
                        </button>
                        <button
                            onClick={() => scrollToSection('about')}
                            className="text-gray-300 hover:text-white transition-colors duration-300"
                        >
                            {t('nav.about')}
                        </button>
                        <button
                            onClick={() => scrollToSection('contact')}
                            className="text-gray-300 hover:text-white transition-colors duration-300"
                        >
                            {t('nav.contact')}
                        </button>

                        {/* Language Switcher */}
                        <div className="flex items-center space-x-2 bg-white/5 backdrop-blur-md px-3 py-2 rounded-full border border-white/10">
                            <button
                                onClick={() => setLanguage('en')}
                                className={`px-3 py-1 rounded-full transition-all duration-300 ${language === 'en'
                                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                                        : 'text-gray-400 hover:text-white'
                                    }`}
                            >
                                EN
                            </button>
                            <button
                                onClick={() => setLanguage('ar')}
                                className={`px-3 py-1 rounded-full transition-all duration-300 ${language === 'ar'
                                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                                        : 'text-gray-400 hover:text-white'
                                    }`}
                            >
                                AR
                            </button>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center space-x-4">
                        {/* Mobile Language Switcher */}
                        <button
                            onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
                            className="bg-white/5 backdrop-blur-md px-3 py-2 rounded-full text-sm font-medium border border-white/10"
                        >
                            {language === 'en' ? 'AR' : 'EN'}
                        </button>

                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="text-gray-300 hover:text-white focus:outline-none"
                        >
                            <svg
                                className="h-6 w-6"
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                {isMenuOpen ? (
                                    <path d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white/5 backdrop-blur-md border-t border-white/10">
                    <div className="px-2 pt-2 pb-3 space-y-1">
                        <button
                            onClick={() => scrollToSection('home')}
                            className="block w-full text-left px-3 py-2 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-300"
                        >
                            {t('nav.home')}
                        </button>
                        <button
                            onClick={() => scrollToSection('services')}
                            className="block w-full text-left px-3 py-2 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-300"
                        >
                            {t('nav.services')}
                        </button>
                        <button
                            onClick={() => scrollToSection('projects')}
                            className="block w-full text-left px-3 py-2 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-300"
                        >
                            {t('nav.projects')}
                        </button>
                        <button
                            onClick={() => scrollToSection('about')}
                            className="block w-full text-left px-3 py-2 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-300"
                        >
                            {t('nav.about')}
                        </button>
                        <button
                            onClick={() => scrollToSection('contact')}
                            className="block w-full text-left px-3 py-2 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-300"
                        >
                            {t('nav.contact')}
                        </button>
                    </div>
                </div>
            )}
        </nav>
    );
}
