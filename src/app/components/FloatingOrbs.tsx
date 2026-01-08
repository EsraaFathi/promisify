'use client';

import React, { useEffect, useRef } from 'react';

export default function FloatingOrbs() {
    const orbsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!orbsRef.current) return;

            const { clientX, clientY } = e;
            const moveX = (clientX / window.innerWidth - 0.5) * 20;
            const moveY = (clientY / window.innerHeight - 0.5) * 20;

            orbsRef.current.style.transform = `translate(${moveX}px, ${moveY}px)`;
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div
            ref={orbsRef}
            className="fixed top-0 left-0 w-full h-full z-0 overflow-hidden pointer-events-none transition-transform duration-300 ease-out"
        >
            {/* Orb 1 - Purple */}
            <div
                className="absolute w-[500px] h-[500px] rounded-full -top-[10%] -left-[10%] opacity-60 blur-[80px] animate-float"
                style={{
                    background: 'radial-gradient(circle, rgba(102, 126, 234, 0.8) 0%, rgba(102, 126, 234, 0) 70%)',
                    animationDelay: '0s',
                    animationDuration: '25s'
                }}
            />

            {/* Orb 2 - Pink */}
            <div
                className="absolute w-[400px] h-[400px] rounded-full top-[50%] -right-[10%] opacity-60 blur-[80px] animate-float"
                style={{
                    background: 'radial-gradient(circle, rgba(240, 147, 251, 0.7) 0%, rgba(240, 147, 251, 0) 70%)',
                    animationDelay: '5s',
                    animationDuration: '30s'
                }}
            />

            {/* Orb 3 - Blue */}
            <div
                className="absolute w-[600px] h-[600px] rounded-full -bottom-[20%] left-[30%] opacity-60 blur-[80px] animate-float"
                style={{
                    background: 'radial-gradient(circle, rgba(79, 172, 254, 0.6) 0%, rgba(79, 172, 254, 0) 70%)',
                    animationDelay: '10s',
                    animationDuration: '35s'
                }}
            />

            {/* Orb 4 - Red */}
            <div
                className="absolute w-[350px] h-[350px] rounded-full top-[30%] left-[50%] opacity-60 blur-[80px] animate-float"
                style={{
                    background: 'radial-gradient(circle, rgba(245, 87, 108, 0.7) 0%, rgba(245, 87, 108, 0) 70%)',
                    animationDelay: '15s',
                    animationDuration: '28s'
                }}
            />
        </div>
    );
}
