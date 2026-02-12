"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";

export default function ScrollImageSequence() {
    const [currentFrame, setCurrentFrame] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);
    const totalFrames = 80;

    useEffect(() => {
        const handleScroll = () => {
            if (!containerRef.current) return;

            // Get scroll position
            const scrollTop = window.scrollY;
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;

            // Calculate scroll progress (0 to 1)
            const maxScroll = documentHeight - windowHeight;
            const scrollProgress = Math.min(scrollTop / maxScroll, 1);

            // Map scroll progress to frame number
            const frameIndex = Math.floor(scrollProgress * (totalFrames - 1));
            setCurrentFrame(frameIndex);
        };

        // Add scroll listener
        window.addEventListener('scroll', handleScroll, { passive: true });

        // Initial call
        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const frameNumber = currentFrame.toString().padStart(3, '0');

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 w-full h-screen z-0"
        >
            <Image
                src={`/hero/animacao_000/animacao_${frameNumber}.jpg`}
                alt="Background Animation"
                fill
                className="object-cover"
                priority
                quality={90}
            />
            {/* Dark overlay for better text readability */}
            <div className="absolute inset-0 bg-black/40" />
        </div>
    );
}
