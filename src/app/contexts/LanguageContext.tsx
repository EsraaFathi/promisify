'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const translations = {
    en: {
        // Navigation
        'nav.home': 'Home',
        'nav.services': 'Services',
        'nav.projects': 'Projects',
        'nav.about': 'About',
        'nav.contact': 'Contact',

        // Hero Section
        'hero.title': 'Transform Your Business',
        'hero.subtitle': 'with Cutting-Edge IT Solutions',
        'hero.description': 'We deliver innovative technology solutions that drive growth and efficiency. From web development to enterprise systems, we bring your vision to life.',
        'hero.cta': 'Get Started',
        'hero.learn': 'Learn More',

        // Services
        'services.title': 'Our Services',
        'services.subtitle': 'Comprehensive IT Solutions for Your Business',
        'services.web.title': 'Web Development',
        'services.web.desc': 'Custom websites and web applications built with modern technologies for optimal performance and user experience.',
        'services.mobile.title': 'Mobile Applications',
        'services.mobile.desc': 'Native and cross-platform mobile apps that engage users and drive business growth.',
        'services.smart.title': 'Smart Systems',
        'services.smart.desc': 'IoT and intelligent automation solutions that optimize operations and reduce costs.',
        'services.erp.title': 'ERP Systems',
        'services.erp.desc': 'Comprehensive enterprise resource planning solutions to streamline your business processes.',

        // Projects
        'projects.title': 'Featured Projects',
        'projects.subtitle': 'Showcasing Our Best Work',
        'projects.view': 'View Project',

        // About
        'about.title': 'Why Choose Promisify?',
        'about.subtitle': 'Your Trusted Technology Partner',
        'about.experience': 'Years of Experience',
        'about.projects': 'Completed Projects',
        'about.clients': 'Happy Clients',
        'about.team': 'Expert Team Members',

        // Contact
        'contact.title': 'Get In Touch',
        'contact.subtitle': "Let's Build Something Amazing Together",
        'contact.name': 'Your Name',
        'contact.email': 'Email Address',
        'contact.message': 'Your Message',
        'contact.send': 'Send Message',

        // Footer
        'footer.rights': 'All rights reserved.',
        'footer.company': 'Promisify IT Solutions',

        // Chatbot
        'chat.welcome': 'Hi! How can I help you today?',
        'chat.placeholder': 'Type your message...',
        'chat.send': 'Send',
    },
    ar: {
        // Navigation
        'nav.home': 'الرئيسية',
        'nav.services': 'الخدمات',
        'nav.projects': 'المشاريع',
        'nav.about': 'من نحن',
        'nav.contact': 'اتصل بنا',

        // Hero Section
        'hero.title': 'حوّل عملك',
        'hero.subtitle': 'بحلول تقنية متطورة',
        'hero.description': 'نقدم حلول تقنية مبتكرة تدفع النمو والكفاءة. من تطوير الويب إلى أنظمة المؤسسات، نحول رؤيتك إلى واقع.',
        'hero.cta': 'ابدأ الآن',
        'hero.learn': 'اعرف المزيد',

        // Services
        'services.title': 'خدماتنا',
        'services.subtitle': 'حلول تقنية شاملة لعملك',
        'services.web.title': 'تطوير المواقع',
        'services.web.desc': 'مواقع وتطبيقات ويب مخصصة مبنية بتقنيات حديثة لأداء مثالي وتجربة مستخدم رائعة.',
        'services.mobile.title': 'تطبيقات الجوال',
        'services.mobile.desc': 'تطبيقات جوال أصلية ومتعددة المنصات تجذب المستخدمين وتدفع نمو الأعمال.',
        'services.smart.title': 'الأنظمة الذكية',
        'services.smart.desc': 'حلول إنترنت الأشياء والأتمتة الذكية التي تحسن العمليات وتقلل التكاليف.',
        'services.erp.title': 'أنظمة ERP',
        'services.erp.desc': 'حلول تخطيط موارد المؤسسات الشاملة لتبسيط عمليات عملك.',

        // Projects
        'projects.title': 'مشاريعنا المميزة',
        'projects.subtitle': 'عرض أفضل أعمالنا',
        'projects.view': 'عرض المشروع',

        // About
        'about.title': 'لماذا تختار Promisify؟',
        'about.subtitle': 'شريكك التقني الموثوق',
        'about.experience': 'سنوات من الخبرة',
        'about.projects': 'مشروع مكتمل',
        'about.clients': 'عميل سعيد',
        'about.team': 'خبير في الفريق',

        // Contact
        'contact.title': 'تواصل معنا',
        'contact.subtitle': 'لنبني شيئاً مذهلاً معاً',
        'contact.name': 'اسمك',
        'contact.email': 'البريد الإلكتروني',
        'contact.message': 'رسالتك',
        'contact.send': 'إرسال',

        // Footer
        'footer.rights': 'جميع الحقوق محفوظة.',
        'footer.company': 'Promisify لحلول تقنية المعلومات',

        // Chatbot
        'chat.welcome': 'مرحباً! كيف يمكنني مساعدتك اليوم؟',
        'chat.placeholder': 'اكتب رسالتك...',
        'chat.send': 'إرسال',
    },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguage] = useState<Language>('en');

    useEffect(() => {
        // Update document direction based on language
        document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = language;
    }, [language]);

    const t = (key: string): string => {
        return translations[language][key as keyof typeof translations.en] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
