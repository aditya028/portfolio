"use client";

import { motion } from "framer-motion";
import { projects } from "@/lib/data";
import { GlassCard } from "@/components/GlassCard";
import { ExternalLink, Github, Layers } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Projects() {
    return (
        <section id="projects" className="relative py-24 px-6 bg-slate-900/30">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold font-outfit text-white mb-4">
                        Featured <span className="text-cyan-400">Projects</span>
                    </h2>
                    <p className="text-slate-400">Some of the key projects I've built.</p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <GlassCard hoverEffect className="h-full group flex flex-col">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-400">
                                        <Layers size={24} />
                                    </div>
                                    <div className="flex gap-2">
                                        <Link
                                            href={project.link}
                                            target="_blank"
                                            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                                        >
                                            <Github size={18} />
                                        </Link>
                                    </div>
                                </div>

                                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                                    {project.name}
                                </h3>

                                <p className="text-slate-400 leading-relaxed mb-6 flex-grow">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tech.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1 text-xs font-medium rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
