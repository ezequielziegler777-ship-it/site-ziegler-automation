"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ChevronRight } from "lucide-react";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const services = [
    {
        id: 1,
        label: "01",
        title: "Financial Reporting Automation",
        description: "Real-time financial data aggregation and intelligent report generation.",
    },
    {
        id: 2,
        label: "02",
        title: "Lead Scoring & Qualification",
        description: "AI-powered lead analysis with predictive conversion modeling.",
    },
    {
        id: 3,
        label: "03",
        title: "Predictive Analytics",
        description: "Advanced forecasting using multi-model AI ensemble techniques.",
    },
    {
        id: 4,
        label: "04",
        title: "Customer Support Orchestration",
        description: "Intelligent ticket routing with context-aware AI assistance.",
    },
    {
        id: 5,
        label: "05",
        title: "Data Pipeline Engineering",
        description: "Automated ETL workflows with real-time validation and monitoring.",
    },
];

export default function ValueProposition() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="solutions" className="relative py-32 px-6">
            <div className="max-w-5xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-4">
                        What We <span className="gradient-text">Build</span>
                    </h2>
                    <p className="text-steel-400 text-lg">
                        Enterprise automation solutions that scale with precision.
                    </p>
                </motion.div>

                {/* Services List */}
                <motion.div
                    ref={ref}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={staggerContainer}
                    className="space-y-4"
                >
                    {services.map((service) => (
                        <motion.div
                            key={service.id}
                            variants={fadeInUp}
                            whileHover={{ x: 8 }}
                            className="group glass rounded-2xl p-6 md:p-8 cursor-pointer transition-all duration-300 hover:border-steel-600"
                        >
                            <div className="flex items-start gap-6">
                                {/* Label */}
                                <div className="font-mono text-steel-500 text-sm pt-1 min-w-[3rem]">
                                    {service.label}
                                </div>

                                {/* Content */}
                                <div className="flex-1">
                                    <h3 className="text-2xl md:text-3xl font-bold mb-2 group-hover:gradient-text transition-all duration-300">
                                        {service.title}
                                    </h3>
                                    <p className="text-steel-400 leading-relaxed">
                                        {service.description}
                                    </p>
                                </div>

                                {/* Arrow icon */}
                                <ChevronRight className="w-6 h-6 text-steel-600 group-hover:text-electric group-hover:translate-x-1 transition-all duration-300 mt-2" />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
