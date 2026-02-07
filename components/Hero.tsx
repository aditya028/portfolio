"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/lib/data";
import { ArrowRight, Terminal, Server, Database } from "lucide-react";
import Link from "next/link";

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 px-6">
            <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">

                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="z-10"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-6"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                        </span>
                        Available for new opportunities
                    </motion.div>

                    <h1 className="text-5xl md:text-7xl font-bold font-outfit tracking-tight text-white mb-6 leading-tight">
                        Hi, I'm <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">
                            {personalInfo.name}
                        </span>
                    </h1>

                    <p className="text-xl text-slate-400 mb-8 max-w-lg leading-relaxed">
                        {personalInfo.title}. <br />
                        Specializing in high-performance <span className="text-slate-200">Backend Systems</span>, <span className="text-slate-200">Cloud Infrastructure</span>, and <span className="text-slate-200">Scalable Architectures</span>.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <Link
                            href="#projects"
                            className="group relative px-8 py-4 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-full transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] flex items-center gap-2"
                        >
                            View Work
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>

                        <Link
                            href="#contact"
                            className="px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold rounded-full transition-all hover:scale-105 backdrop-blur-sm"
                        >
                            Contact Me
                        </Link>
                    </div>
                </motion.div>

                {/* Right Visual - Abstract 3D/Glass Element */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="relative z-0 hidden lg:flex justify-center items-center"
                >
                    {/* Animated Glowing Orb Background */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 blur-[100px] rounded-full sm:w-[500px] sm:h-[500px]" />

                    {/* Floating Glass Cards Composition */}
                    <div className="relative w-[400px] h-[400px]">

                        {/* Main Center Card (Code/Terminal) */}
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                            className="absolute inset-0 m-auto w-64 h-80 bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl z-20"
                        >
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-3 h-3 rounded-full bg-red-500" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                <div className="w-3 h-3 rounded-full bg-green-500" />
                            </div>
                            <div className="space-y-3">
                                <div className="h-2 w-1/2 bg-slate-700/50 rounded animate-pulse" />
                                <div className="h-2 w-3/4 bg-slate-700/50 rounded animate-pulse delay-75" />
                                <div className="h-2 w-full bg-slate-700/50 rounded animate-pulse delay-150" />
                                <div className="mt-6 p-3 bg-black/50 rounded-lg border border-white/5 font-mono text-xs text-green-400">
                                    $ service start kafka <br />
                                    $ service start redis <br />
                                    $ deploy --prod
                                </div>
                            </div>
                        </motion.div>

                        {/* Floating Icon Cards */}
                        <motion.div
                            animate={{ y: [0, 15, 0], rotate: [0, 5, 0] }}
                            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                            className="absolute -top-4 -right-4 bg-slate-800/80 backdrop-blur-lg p-4 rounded-xl border border-white/10 shadow-xl z-30"
                        >
                            <Server className="w-8 h-8 text-purple-400" />
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, -15, 0], rotate: [0, -5, 0] }}
                            transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 0.5 }}
                            className="absolute bottom-12 -left-8 bg-slate-800/80 backdrop-blur-lg p-4 rounded-xl border border-white/10 shadow-xl z-30"
                        >
                            <Database className="w-8 h-8 text-cyan-400" />
                        </motion.div>

                        <motion.div
                            animate={{ x: [0, 10, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 2 }}
                            className="absolute top-1/2 -right-12 bg-slate-800/80 backdrop-blur-lg p-4 rounded-xl border border-white/10 shadow-xl z-10"
                        >
                            <Terminal className="w-6 h-6 text-white" />
                        </motion.div>

                    </div>
                </motion.div>
            </div>
        </section>
    );
}
