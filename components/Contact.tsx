"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/lib/data";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function Contact() {
    return (
        <section id="contact" className="relative py-24 px-6 overflow-hidden">
            {/* Background Glow */}
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] translate-y-1/2 translate-x-1/2" />

            <div className="container mx-auto max-w-4xl text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-4xl md:text-6xl font-bold font-outfit text-white mb-6">
                        Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Collaborate</span>
                    </h2>
                    <p className="text-slate-400 text-lg mb-12 max-w-2xl mx-auto">
                        I'm currently looking for new opportunities to build scalable systems. Whether you have a question or just want to say hi, my inbox is always open.
                    </p>

                    <Link
                        href={`mailto:${personalInfo.email}`}
                        className="inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-900 font-bold rounded-full hover:bg-cyan-50 transition-colors mb-16"
                    >
                        <Mail size={20} />
                        Say Hello
                    </Link>

                    <div className="grid md:grid-cols-3 gap-6 max-w-2xl mx-auto">
                        {[
                            { name: "GitHub", icon: Github, href: personalInfo.links.github, color: "hover:text-white" },
                            { name: "LinkedIn", icon: Linkedin, href: personalInfo.links.linkedin, color: "hover:text-blue-400" },
                            { name: "Email", icon: Mail, href: `mailto:${personalInfo.email}`, color: "hover:text-cyan-400" },
                        ].map((social) => (
                            <Link
                                key={social.name}
                                href={social.href}
                                target="_blank"
                                className={`flex items-center justify-center gap-3 p-4 rounded-xl bg-white/5 border border-white/5 backdrop-blur-sm transition-all hover:bg-white/10 ${social.color} group`}
                            >
                                <social.icon size={20} />
                                <span className="font-medium text-slate-300 group-hover:text-white">{social.name}</span>
                                <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                            </Link>
                        ))}
                    </div>

                    <footer className="mt-24 text-slate-500 text-sm">
                        <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
                        <p className="mt-2">Built with Next.js, Tailwind CSS & Framer Motion.</p>
                    </footer>
                </motion.div>
            </div>
        </section>
    );
}
