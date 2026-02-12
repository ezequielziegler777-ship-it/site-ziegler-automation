"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { staggerContainer, fadeInUp, slideInRight } from "@/lib/animations";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center px-6 pt-32 pb-20">
            {/* Content */}
            <motion.div
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
                className="relative z-10 max-w-7xl mx-auto"
            >
                {/* Centered Text Content */}
                <motion.div variants={slideInRight} className="text-center max-w-4xl mx-auto">
                    {/* Small label */}
                    <div className="mb-6">
                        <span className="font-mono text-xs uppercase tracking-widest text-steel-100 border border-steel-400 px-4 py-2 rounded-full bg-black/30 backdrop-blur-sm">
                            Futurismo Industrial
                        </span>
                    </div>

                    {/* Main Headline */}
                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-8">
                        <span className="block text-white">AUTOMATING</span>
                        <span className="block gradient-text">THE IMPOSSIBLE.</span>
                    </h1>

                    {/* Subheadline */}
                    <p className="text-xl md:text-2xl text-steel-100 mb-12 leading-relaxed max-w-3xl mx-auto">
                        Ziegler: Inteligência, Scaled. Orquestração de IA de nível empresarial usando{" "}
                        <span className="text-rust-light font-semibold">n8n</span>,{" "}
                        <span className="text-electric-light font-semibold">Claude</span> e{" "}
                        <span className="text-electric font-semibold">Gemini</span>.
                    </p>

                    {/* CTA Button */}
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-rust to-electric px-8 py-4 rounded-xl font-semibold text-lg overflow-hidden transition-all duration-300 hover:shadow-2xl"
                    >
                        <span className="relative z-10">Deploy Intelligence</span>
                        <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />

                        {/* Glow effect on hover */}
                        <div className="absolute inset-0 bg-gradient-to-r from-rust-light to-electric-light opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
                    </motion.button>

                    {/* Scroll indicator */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.5, duration: 0.8 }}
                        className="mt-20"
                    >
                        <div className="flex flex-col items-center gap-2">
                            <span className="text-steel-300 text-sm font-mono">Role para ver a animação</span>
                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                                className="w-6 h-10 border-2 border-steel-400 rounded-full flex items-start justify-center p-2"
                            >
                                <div className="w-1.5 h-1.5 bg-steel-400 rounded-full" />
                            </motion.div>
                        </div>
                    </motion.div>
                </motion.div>
            </motion.div>
        </section>
    );
}
