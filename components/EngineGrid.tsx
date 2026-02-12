"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Workflow, Brain, Sparkles, TrendingUp, Zap } from "lucide-react";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const techCards = [
    {
        id: 1,
        title: "n8n: The Engine",
        description: "Dupla inteligência, scaled. Orquestração de IA de nível empresarial usando n8n, Claude e Gemini.",
        icon: Workflow,
        color: "rust",
        size: "large",
        gradient: "from-rust/20 via-electric/10 to-transparent",
        glow: "glow-rust",
    },
    {
        id: 2,
        title: "ChatGPT",
        subtitle: "Generative Power",
        description: "Geração generativa de conteúdo com ChatGPT.",
        icon: Sparkles,
        color: "green",
        size: "small",
        gradient: "from-emerald-500/20 to-teal-500/10",
        glow: "shadow-emerald-500/30",
    },
    {
        id: 3,
        title: "Claude",
        subtitle: "Semantic Analysis",
        description: "Análise semântica avançada.",
        icon: Brain,
        color: "orange",
        size: "small",
        gradient: "from-orange-500/20 to-rust/10",
        glow: "shadow-orange-500/30",
    },
    {
        id: 4,
        title: "Gemini",
        subtitle: "Multimodal Vision",
        description: "Visão multimodal com Gemini.",
        icon: Zap,
        color: "blue",
        size: "small",
        gradient: "from-blue-500/20 to-electric/10",
        glow: "glow-electric",
    },
    {
        id: 5,
        title: "Equinix",
        subtitle: "Gemini Multimodal",
        description: "Infraestrutura de alto desempenho.",
        icon: Zap,
        color: "purple",
        size: "small",
        gradient: "from-purple-500/20 to-electric/10",
        glow: "shadow-purple-500/30",
    },
    {
        id: 6,
        title: "ROI & Growth",
        description: "Growth intensive advising and comprehensive ROI.",
        icon: TrendingUp,
        color: "gradient",
        size: "tall",
        gradient: "from-rust/30 via-electric/20 to-purple-500/10",
        glow: "glow-electric",
    },
];

export default function EngineGrid() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="technology" className="relative py-20 px-6">
            <div className="max-w-7xl mx-auto">
                {/* Bento Grid */}
                <motion.div
                    ref={ref}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={staggerContainer}
                    className="grid grid-cols-1 md:grid-cols-6 gap-4"
                >
                    {/* Large card - n8n */}
                    <motion.div
                        variants={fadeInUp}
                        whileHover={{ scale: 1.02 }}
                        className="md:col-span-3 md:row-span-2 group relative glass-strong rounded-3xl p-8 overflow-hidden cursor-pointer transition-all duration-300 hover:border-steel-600 min-h-[400px]"
                    >
                        {/* Background gradient */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${techCards[0].gradient} opacity-50 group-hover:opacity-70 transition-opacity duration-300`} />

                        {/* Glow effect on hover */}
                        <div className={`absolute inset-0 ${techCards[0].glow} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                        {/* Content */}
                        <div className="relative z-10 h-full flex flex-col">
                            {/* Central icon with pulsing animation */}
                            <div className="flex-1 flex items-center justify-center">
                                <div className="relative">
                                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-rust to-electric p-1 animate-pulse-slow">
                                        <div className="w-full h-full rounded-full bg-obsidian flex items-center justify-center">
                                            <Workflow className="w-16 h-16 text-rust" />
                                        </div>
                                    </div>
                                    {/* Pulsing indicator */}
                                    <div className="absolute -top-2 -right-2">
                                        <div className="relative">
                                            <div className="w-4 h-4 bg-rust rounded-full animate-pulse" />
                                            <div className="absolute inset-0 w-4 h-4 bg-rust rounded-full animate-ping" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Text at bottom */}
                            <div className="mt-auto">
                                <h3 className="text-3xl font-bold mb-3">{techCards[0].title}</h3>
                                <p className="text-steel-400 text-sm leading-relaxed">
                                    {techCards[0].description}
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Small cards - ChatGPT, Claude, Gemini, Equinix */}
                    {techCards.slice(1, 5).map((card) => {
                        const Icon = card.icon;
                        return (
                            <motion.div
                                key={card.id}
                                variants={fadeInUp}
                                whileHover={{ scale: 1.02 }}
                                className="md:col-span-3 md:row-span-1 group relative glass-strong rounded-3xl p-6 overflow-hidden cursor-pointer transition-all duration-300 hover:border-steel-600 min-h-[190px]"
                            >
                                {/* Background gradient */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-50 group-hover:opacity-70 transition-opacity duration-300`} />

                                {/* Glow effect on hover */}
                                <div className={`absolute inset-0 ${card.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                                {/* Content */}
                                <div className="relative z-10 h-full flex items-center gap-4">
                                    {/* Icon */}
                                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${card.color === 'green' ? 'from-emerald-500/30 to-teal-500/30' :
                                            card.color === 'orange' ? 'from-orange-500/30 to-rust/30' :
                                                card.color === 'blue' ? 'from-blue-500/30 to-electric/30' :
                                                    'from-purple-500/30 to-electric/30'
                                        } flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                                        <Icon className={`w-8 h-8 ${card.color === 'green' ? 'text-emerald-400' :
                                                card.color === 'orange' ? 'text-orange-400' :
                                                    card.color === 'blue' ? 'text-blue-400' :
                                                        'text-purple-400'
                                            }`} />
                                    </div>

                                    {/* Text */}
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold mb-1">{card.title}</h3>
                                        <p className="text-sm font-semibold text-steel-300 mb-1">{card.subtitle}</p>
                                        <p className="text-steel-500 text-xs leading-relaxed">
                                            {card.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}

                    {/* Tall card - ROI & Growth */}
                    <motion.div
                        variants={fadeInUp}
                        whileHover={{ scale: 1.02 }}
                        className="md:col-span-3 md:row-span-2 group relative glass-strong rounded-3xl p-8 overflow-hidden cursor-pointer transition-all duration-300 hover:border-steel-600 min-h-[400px]"
                    >
                        {/* Background gradient */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${techCards[5].gradient} opacity-50 group-hover:opacity-70 transition-opacity duration-300`} />

                        {/* Glow effect on hover */}
                        <div className={`absolute inset-0 ${techCards[5].glow} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                        {/* Content */}
                        <div className="relative z-10 h-full flex flex-col">
                            <div className="mb-6">
                                <TrendingUp className="w-12 h-12 text-electric group-hover:scale-110 transition-transform duration-300" />
                            </div>

                            <h3 className="text-3xl font-bold mb-3">{techCards[5].title}</h3>
                            <p className="text-steel-400 text-sm leading-relaxed mb-6">
                                {techCards[5].description}
                            </p>

                            {/* Chart visualization */}
                            <div className="flex-1 flex items-end gap-2 mt-auto">
                                {[40, 60, 45, 80, 65, 90, 75, 95].map((height, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ height: 0 }}
                                        animate={isInView ? { height: `${height}%` } : { height: 0 }}
                                        transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                                        className="flex-1 bg-gradient-to-t from-rust via-electric to-purple-500 rounded-t-lg min-h-[20px]"
                                    />
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
