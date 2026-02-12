"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

export default function Header() {
    return (
        <motion.header
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
        >
            <nav className="glass max-w-7xl mx-auto rounded-2xl px-8 py-4 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-rust to-electric rounded-lg" />
                    <span className="text-xl font-bold tracking-tight">
                        Ziegler <span className="text-steel-400">Automation</span>
                    </span>
                </div>

                {/* Navigation Links */}
                <div className="hidden md:flex items-center gap-8">
                    <a
                        href="#solutions"
                        className="text-steel-300 hover:text-steel-100 transition-colors duration-300 text-sm font-medium"
                    >
                        Solutions
                    </a>
                    <a
                        href="#technology"
                        className="text-steel-300 hover:text-steel-100 transition-colors duration-300 text-sm font-medium"
                    >
                        Technology
                    </a>
                    <a
                        href="#contact"
                        className="text-steel-300 hover:text-steel-100 transition-colors duration-300 text-sm font-medium"
                    >
                        Contact
                    </a>
                </div>
            </nav>
        </motion.header>
    );
}
