"use client";

import { motion } from "framer-motion";
import { experience } from "@/lib/data";
import { GlassCard } from "@/components/GlassCard";
import { Briefcase, Calendar, MapPin } from "lucide-react";

export function Experience() {
    return (
        <section id="experience" className="relative py-24 px-6">
            <div className="container mx-auto max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold font-outfit text-white mb-4">
                        Professional <span className="text-purple-400">Experience</span>
                    </h2>
                </motion.div>

                <div className="relative border-l border-white/10 ml-4 md:ml-12 pl-8 md:pl-12 space-y-12">
                    {experience.map((job, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="relative"
                        >
                            {/* Timeline Dot */}
                            <div className="absolute -left-[41px] md:-left-[57px] top-6 w-5 h-5 rounded-full bg-cyan-500 border-4 border-slate-900 shadow-[0_0_10px_rgba(6,182,212,0.5)]" />

                            <GlassCard className="p-8">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                                    <div>
                                        <h3 className="text-2xl font-bold text-white">{job.role}</h3>
                                        <div className="flex items-center gap-2 text-cyan-400 font-medium mt-1">
                                            <Briefcase size={16} />
                                            <span>{job.company}</span>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-2 text-slate-400 text-sm md:text-right">
                                        <div className="flex items-center gap-2 md:justify-end">
                                            <Calendar size={14} />
                                            {job.date}
                                        </div>
                                        <div className="flex items-center gap-2 md:justify-end">
                                            <MapPin size={14} />
                                            {job.location}
                                        </div>
                                    </div>
                                </div>

                                <ul className="space-y-3">
                                    {job.description.map((desc, i) => (
                                        <li key={i} className="flex gap-3 text-slate-300">
                                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-purple-500 flex-shrink-0" />
                                            <span className="leading-relaxed">{desc}</span>
                                        </li>
                                    ))}
                                </ul>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
