"use client";

import { motion } from "framer-motion";
import { personalInfo, skills } from "@/lib/data";
import { GlassCard } from "@/components/GlassCard";
import { Code2, Database, Layout, Terminal } from "lucide-react";

export function About() {
    const skillCategories = [
        { name: "Backend & Cloud", icon: <Database className="w-5 h-5 text-purple-400" />, skills: skills.backend },
        { name: "Frontend & UI", icon: <Layout className="w-5 h-5 text-cyan-400" />, skills: skills.frontend },
        { name: "Languages & Libs", icon: <Code2 className="w-5 h-5 text-green-400" />, skills: skills.libraries },
        { name: "CS Fundamentals", icon: <Terminal className="w-5 h-5 text-orange-400" />, skills: skills.coursework },
    ];

    return (
        <section id="about" className="relative py-24 px-6 overflow-hidden">
            <div className="absolute top-1/2 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[100px] -translate-x-1/2" />

            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold font-outfit text-white mb-4">
                        About <span className="text-cyan-400">Me</span>
                    </h2>
                    <p className="max-w-2xl mx-auto text-slate-400 text-lg">
                        A passionate engineer bridging the gap between scalable backend systems and intuitive user interfaces.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Bio Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <GlassCard className="h-full flex flex-col justify-center">
                            <h3 className="text-2xl font-semibold text-white mb-6">Hello, I'm {personalInfo.name}</h3>
                            <p className="text-slate-300 leading-relaxed mb-6 text-lg">
                                {personalInfo.about}
                            </p>
                            <p className="text-slate-400 leading-relaxed">
                                With a strong foundation in Computer Science from Gaya College of Engineering, I've honed my skills in building robust architectures. My journey involves solving complex problems, optimizing database queries, and ensuring seamless data flow across microservices.
                            </p>

                            <div className="mt-8 pt-8 border-t border-white/5 flex gap-8">
                                <div>
                                    <span className="block text-3xl font-bold text-white">3+</span>
                                    <span className="text-sm text-slate-400">Years Exp</span>
                                </div>
                                <div>
                                    <span className="block text-3xl font-bold text-white">400+</span>
                                    <span className="text-sm text-slate-400">Problems Solved</span>
                                </div>
                                <div>
                                    <span className="block text-3xl font-bold text-white">5+</span>
                                    <span className="text-sm text-slate-400">Major Projects</span>
                                </div>
                            </div>
                        </GlassCard>
                    </motion.div>

                    {/* Skills Section */}
                    <div className="grid sm:grid-cols-2 gap-4">
                        {skillCategories.map((category, index) => (
                            <motion.div
                                key={category.name}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <GlassCard hoverEffect className="h-full">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="p-2 rounded-lg bg-white/5 border border-white/5">
                                            {category.icon}
                                        </div>
                                        <h4 className="text-lg font-medium text-white">{category.name}</h4>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {category.skills.map((skill) => (
                                            <span
                                                key={skill}
                                                className="px-3 py-1 text-xs font-medium rounded-full bg-slate-800/50 border border-white/5 text-slate-300"
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </GlassCard>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
