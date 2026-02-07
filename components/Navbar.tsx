"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/lib/data";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

export function Navbar() {
    const links = [
        { name: "About", href: "#about" },
        { name: "Experience", href: "#experience" },
        { name: "Projects", href: "#projects" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center pt-6 px-4"
        >
            <div className="flex items-center gap-6 rounded-full border border-white/10 bg-white/5 px-6 py-3 backdrop-blur-md shadow-lg ring-1 ring-white/10">
                <Link href="/" className="text-xl font-bold font-outfit text-white mr-4 tracking-tighter">
                    AN<span className="text-cyan-400">.</span>
                </Link>

                <div className="hidden md:flex items-center gap-6">
                    {links.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                <div className="h-6 w-px bg-white/10 mx-2 hidden md:block" />

                <div className="flex items-center gap-4">
                    <Link href={personalInfo.links.github} target="_blank" className="text-slate-400 hover:text-white transition-colors">
                        <Github size={20} />
                    </Link>
                    <Link href={personalInfo.links.linkedin} target="_blank" className="text-slate-400 hover:text-white transition-colors">
                        <Linkedin size={20} />
                    </Link>
                    <Link href={`mailto:${personalInfo.email}`} className="text-slate-400 hover:text-white transition-colors">
                        <Mail size={20} />
                    </Link>
                </div>
            </div>
        </motion.nav>
    );
}
