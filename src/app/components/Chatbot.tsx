'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface Message {
    text: string;
    isUser: boolean;
    timestamp: Date;
}

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputValue, setInputValue] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const { t, language } = useLanguage();

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        if (isOpen && messages.length === 0) {
            setMessages([
                {
                    text: t('chat.welcome'),
                    isUser: false,
                    timestamp: new Date(),
                },
            ]);
        }
    }, [isOpen, t]);

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const userMessage: Message = {
            text: inputValue,
            isUser: true,
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInputValue('');

        setTimeout(() => {
            const botResponse = getBotResponse(inputValue, language);
            setMessages((prev) => [
                ...prev,
                {
                    text: botResponse,
                    isUser: false,
                    timestamp: new Date(),
                },
            ]);
        }, 1000);
    };

    const getBotResponse = (input: string, lang: string): string => {
        const lowerInput = input.toLowerCase();

        if (lang === 'ar') {
            if (lowerInput.includes('خدمات') || lowerInput.includes('خدمة')) {
                return 'نقدم خدمات تطوير المواقع، تطبيقات الجوال، الأنظمة الذكية، وأنظمة ERP. أي خدمة تهمك؟';
            }
            if (lowerInput.includes('سعر') || lowerInput.includes('تكلفة')) {
                return 'الأسعار تعتمد على متطلبات المشروع. يمكنك التواصل معنا للحصول على عرض سعر مخصص.';
            }
            if (lowerInput.includes('تواصل') || lowerInput.includes('اتصال')) {
                return 'يمكنك التواصل معنا عبر نموذج الاتصال في الأسفل أو عبر البريد الإلكتروني: info@promisify.com';
            }
            return 'شكراً لتواصلك! كيف يمكنني مساعدتك بشكل أفضل؟';
        } else {
            if (lowerInput.includes('service') || lowerInput.includes('what do you')) {
                return 'We offer Web Development, Mobile Apps, Smart Systems, and ERP Solutions. Which service interests you?';
            }
            if (lowerInput.includes('price') || lowerInput.includes('cost')) {
                return 'Pricing depends on project requirements. Contact us for a custom quote!';
            }
            if (lowerInput.includes('contact') || lowerInput.includes('reach')) {
                return 'You can reach us through the contact form below or email us at: info@promisify.com';
            }
            return 'Thanks for reaching out! How can I help you better?';
        }
    };

    return (
        <div className="fixed bottom-8 right-8 z-[1000]">
            {isOpen && (
                <div className="absolute bottom-20 right-0 w-[380px] h-[500px] bg-[rgba(26,26,46,0.95)] backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl flex flex-col overflow-hidden origin-bottom-right animate-chatbot-open">
                    {/* Header */}
                    <div className="p-4 border-b border-white/10 bg-gradient-to-r from-purple-600 to-pink-600">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                                    <svg
                                        className="w-6 h-6 text-white"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                                        />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-white">Promisify Assistant</h3>
                                    <p className="text-xs text-white/70">Online</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="text-white/70 hover:text-white transition-colors"
                            >
                                <svg
                                    className="w-5 h-5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {messages.map((message, index) => (
                            <div
                                key={index}
                                className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[80%] rounded-2xl px-4 py-2 ${message.isUser
                                            ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                                            : 'bg-white/5 backdrop-blur-md border border-white/10 text-gray-200'
                                        }`}
                                >
                                    <p className="text-sm">{message.text}</p>
                                    <p className="text-xs opacity-70 mt-1">
                                        {message.timestamp.toLocaleTimeString(language === 'ar' ? 'ar-EG' : 'en-US', {
                                            hour: '2-digit',
                                            minute: '2-digit',
                                        })}
                                    </p>
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="p-4 border-t border-white/10">
                        <div className="flex space-x-2">
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                placeholder={t('chat.placeholder')}
                                className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                            />
                            <button
                                onClick={handleSend}
                                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full px-6 py-2 font-medium hover:shadow-lg transition-all duration-300 hover:scale-105"
                            >
                                {t('chat.send')}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center cursor-pointer shadow-lg shadow-purple-500/50 transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-purple-500/70"
            >
                <svg
                    className="w-7 h-7 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    {isOpen ? (
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                        />
                    ) : (
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                        />
                    )}
                </svg>
            </button>
        </div>
    );
}
