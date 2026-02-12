"use client";

import { Linkedin, Github, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer id="contact" className="relative py-16 px-6 border-t border-steel-800">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    {/* Logo & Copyright */}
                    <div className="text-center md:text-left">
                        <div className="flex items-center gap-2 mb-3 justify-center md:justify-start">
                            <div className="w-6 h-6 bg-gradient-to-br from-rust to-electric rounded-lg" />
                            <span className="text-lg font-bold tracking-tight">
                                Ziegler <span className="text-steel-400">Automation</span>
                            </span>
                        </div>
                        <p className="text-steel-500 text-sm">
                            © 2026 Ziegler Automation. Joinville, Brazil.
                        </p>
                    </div>

                    {/* Social Links */}
                    <div className="flex items-center gap-6">
                        <a
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center gap-2 text-steel-400 hover:text-electric transition-colors duration-300"
                        >
                            <Linkedin className="w-5 h-5" />
                            <span className="text-sm font-medium hidden md:inline">LinkedIn</span>
                        </a>
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center gap-2 text-steel-400 hover:text-electric transition-colors duration-300"
                        >
                            <Github className="w-5 h-5" />
                            <span className="text-sm font-medium hidden md:inline">GitHub</span>
                        </a>
                        <a
                            href="mailto:contact@ziegler.automation"
                            className="group flex items-center gap-2 text-steel-400 hover:text-rust transition-colors duration-300"
                        >
                            <Mail className="w-5 h-5" />
                            <span className="text-sm font-medium hidden md:inline">Contact</span>
                        </a>
                    </div>
                </div>

                {/* Bottom text */}
                <div className="mt-12 pt-8 border-t border-steel-800 text-center">
                    <p className="text-steel-600 text-xs font-mono">
                        BUILT WITH PRECISION · POWERED BY AI · ENGINEERED FOR SCALE
                    </p>
                </div>
            </div>
        </footer>
    );
}
