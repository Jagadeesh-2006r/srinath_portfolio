import { motion } from 'framer-motion';
import { Code2, Terminal, Database, Laptop, Settings, Cpu } from 'lucide-react';
import { data } from '../data';

const Skills = () => {
    const skillCategories = [
        { name: 'Languages', icon: <Code2 size={22} />, items: data.skills.programming, color: '#6366f1' },
        { name: 'Frameworks', icon: <Terminal size={22} />, items: data.skills.frameworks, color: '#ec4899' },
        { name: 'Data', icon: <Database size={22} />, items: data.skills.databases, color: '#8b5cf6' },
        { name: 'Innovation', icon: <Laptop size={22} />, items: data.skills.technologies, color: '#10b981' },
        { name: 'Tooling', icon: <Settings size={22} />, items: data.skills.tools, color: '#f59e0b' },
    ];

    return (
        <section id="skills" className="relative py-24 bg-[#010413]">
            {/* Background Accent */}
            <div className="absolute inset-0 z-0 opacity-10">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle,rgba(99,102,241,0.1)_0%,transparent_70%)]" />
            </div>

            <div className="section-container relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-24"
                >
                    <div className="max-w-2xl">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                <Cpu size={20} />
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted">Technical Arsenal</span>
                        </div>
                        <h2 className="text-5xl md:text-7xl font-black mb-8 leading-[0.95] tracking-tighter">
                            Engineered <br /> <span className="gradient-text">Proficiencies.</span>
                        </h2>
                        <p className="text-muted font-medium text-lg leading-relaxed opacity-80">
                            A comprehensive distillation of technical expertise prioritized for building high-performance architectures and AI integration.
                        </p>
                    </div>

                    <div className="glass p-8 rounded-[2rem] border-primary/20 hidden lg:block">
                        <div className="flex items-center gap-4">
                            <div className="text-4xl font-black text-primary">05</div>
                            <div className="text-[10px] font-black uppercase tracking-widest text-muted">Technical <br /> Dimensions</div>
                        </div>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                    {skillCategories.map((category, idx) => (
                        <motion.div
                            key={category.name}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                            whileHover={{ y: -5 }}
                            className="glass p-8 rounded-[2.5rem] flex flex-col group hover:border-primary/40 transition-all duration-500"
                        >
                            <div
                                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-8 shadow-2xl transition-transform group-hover:scale-110 group-hover:rotate-6"
                                style={{ backgroundColor: `${category.color}15`, color: category.color, border: `1px solid ${category.color}30` }}
                            >
                                {category.icon}
                            </div>

                            <h3 className="text-lg font-black font-heading mb-8 uppercase tracking-widest leading-none">{category.name}</h3>

                            <div className="space-y-4 mt-auto">
                                {category.items.map((skill) => (
                                    <div key={skill} className="flex items-center gap-3 group/item">
                                        <div className="w-1.5 h-1.5 rounded-full bg-glass-border group-hover/item:bg-primary transition-all group-hover/item:scale-125" />
                                        <span className="text-[11px] font-bold text-muted group-hover/item:text-foreground transition-colors uppercase tracking-widest">{skill}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
