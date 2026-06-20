import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Code, Globe, Cpu, Binary, Zap, Terminal } from 'lucide-react';

import { data } from '../data';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden">
            {/* Dynamic Purple Mesh Background */}
            <div className="absolute top-0 left-0 w-full h-full z-0 overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#792CA2]/20 blur-[150px] rounded-full animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#A05AD2]/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
            </div>

            <div className="section-container relative z-10 w-full flex flex-col items-center">

                {/* Top-Aligned Minimalist Portrait (Starting Point) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: -20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
                    className="mb-12"
                >
                    <div className="elite-mask p-1.5 border-2 border-[#792CA2]/50 shadow-[0_0_40px_rgba(121,44,162,0.4)]">
                        <div className="w-full h-full rounded-full overflow-hidden">
                            <img
                                src={data.profileImage}
                                alt={data.name}
                                className="w-full h-full object-cover"
                                style={{ objectPosition: 'center 15%' }}
                            />
                        </div>
                    </div>
                </motion.div>

                {/* Content Section (Centered & Elite) */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-center max-w-4xl"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 }}
                        className="inline-flex items-center gap-3 px-6 py-2 rounded-full glass border border-[#792CA2]/20 mb-8 shadow-xl"
                    >
                        <Terminal size={14} className="text-primary animate-pulse" />
                        <span className="text-[11px] font-black uppercase tracking-[0.4em] text-muted">Executive Engineering Protocol</span>
                    </motion.div>

                    <h1 className="text-6xl md:text-[6rem] font-black mb-8 leading-[0.85] tracking-tighter">
                        Architect <br /> <span className="gradient-text">Excellence.</span>
                    </h1>

                    <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-16 font-medium leading-relaxed opacity-90">
                        I am <span className="text-foreground border-b-4 border-primary/30 font-black">{data.name}</span>. Leading the development of <span className="text-primary">industrial-grade infrastructures</span> and <span className="text-secondary">AI-enhanced platforms</span>.
                    </p>

                    <div className="flex flex-wrap justify-center items-center gap-10 mb-24">
                        <motion.a
                            href="#projects"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="btn-elite btn-elite-primary shadow-[0_0_30px_rgba(121,44,162,0.5)] px-12 py-6 text-base"
                        >
                            Enterprise Solutions <ArrowRight size={24} />
                        </motion.a>
                        <div className="flex items-center gap-6">
                            <a href={data.links.github} className="p-6 glass rounded-[2.5rem] text-muted hover:text-white transition-all hover:-translate-y-2 hover:border-primary/50">
                                <Code size={26} />
                            </a>
                            <a href={data.links.linkedin} className="p-6 glass rounded-[2.5rem] text-muted hover:text-white transition-all hover:-translate-y-2 hover:border-primary/50">
                                <Globe size={26} />
                            </a>
                        </div>
                    </div>

                    {/* Detailed Data Stream (Data detailly shown) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-6xl mx-auto">
                        {[
                            { label: 'LeetCode Velocity', val: data.codingProfile.leetcode.solved, desc: 'Global Competency', icon: <Binary className="text-primary" /> },
                            { label: 'Engineering CGPA', val: data.education[0].score.split(' ')[0], desc: 'Academic Distinction', icon: <Zap className="text-secondary" /> },
                            { label: 'Full-Stack Core', val: 'Enterprise', desc: 'Industry Ready', icon: <Cpu className="text-accent" /> },
                            { label: 'AI Integration', val: 'Advanced', desc: 'Predictive Models', icon: <Sparkles className="text-primary" /> }
                        ].map((stat, i) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1 + (i * 0.1) }}
                                className="glass p-8 rounded-[2.5rem] border-white/5 hover:border-primary/30 transition-all group flex flex-col items-start text-left shadow-2xl"
                            >
                                <div className="p-4 bg-white/5 rounded-2xl mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                                    {stat.icon}
                                </div>
                                <div className="text-4xl font-black mb-2 tracking-tighter">{stat.val}</div>
                                <div className="text-[10px] font-black uppercase tracking-widest text-[#792CA2] mb-1">{stat.label}</div>
                                <div className="text-[9px] text-muted font-bold uppercase tracking-widest opacity-60">{stat.desc}</div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default Hero;
