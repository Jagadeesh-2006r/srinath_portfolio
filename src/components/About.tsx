import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Zap, Star } from 'lucide-react';
import { data } from '../data';

const About = () => {
    return (
        <section id="about" className="relative overflow-hidden">
            <div className="section-container relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-24"
                >
                    <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">Professional <span className="gradient-text">Trajectory</span></h2>
                    <div className="h-1.5 w-24 gradient-bg mx-auto rounded-full" />
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

                    {/* Elite Education & Recognition */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-16"
                    >
                        <div>
                            <div className="flex items-center gap-4 mb-10">
                                <div className="p-4 glass rounded-3xl text-primary transform -rotate-6">
                                    <GraduationCap size={28} />
                                </div>
                                <h3 className="text-3xl font-black tracking-tight">Education</h3>
                            </div>

                            <div className="space-y-10">
                                {data.education.map((edu, i) => (
                                    <div key={i} className="group relative pl-12 border-l-2 border-glass-border hover:border-primary transition-all duration-500 py-2">
                                        <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-background border-4 border-primary group-hover:scale-125 transition-transform" />
                                        <h4 className="text-xl font-black mb-1 group-hover:text-primary transition-colors">{edu.institution}</h4>
                                        <p className="text-muted text-sm font-bold uppercase tracking-widest mb-4 opacity-70">{edu.degree} — {edu.period}</p>
                                        <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-xl bg-primary/5 text-primary border border-primary/10 text-xs font-black">
                                            <Star size={12} fill="currentColor" />
                                            Academic Standing: {edu.score}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="pt-8">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="p-4 glass rounded-3xl text-secondary rotate-6">
                                    <Star size={28} />
                                </div>
                                <h3 className="text-3xl font-black tracking-tight">Achievements</h3>
                            </div>
                            <div className="space-y-4">
                                {data.achievements.map((ach, i) => (
                                    <div key={i} className="glass p-6 rounded-2xl flex items-center gap-6 group hover:translate-x-2 transition-transform duration-500">
                                        <div className="w-2 h-10 rounded-full bg-secondary opacity-20 group-hover:opacity-100 transition-opacity" />
                                        <p className="text-sm font-bold text-muted group-hover:text-foreground transition-colors leading-relaxed uppercase tracking-tight">{ach}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Elite Experience */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="flex items-center gap-4 mb-10">
                            <div className="p-4 glass rounded-3xl text-accent -rotate-3">
                                <Briefcase size={28} />
                            </div>
                            <h3 className="text-3xl font-black tracking-tight">Industry Pulse</h3>
                        </div>

                        <div className="space-y-8">
                            {data.internships.map((job, i) => (
                                <div key={i} className="glass p-12 rounded-[3rem] relative overflow-hidden group shadow-2xl">
                                    {/* Decorative mesh inside card */}
                                    <div className="absolute top-[-20%] right-[-10%] w-60 h-60 bg-accent/5 blur-3xl rounded-full group-hover:bg-accent/10 transition-colors" />

                                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
                                        <div>
                                            <h4 className="text-3xl font-black group-hover:text-accent transition-colors leading-none">{job.company}</h4>
                                            <div className="flex items-center gap-3 mt-3">
                                                <span className="text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 bg-accent/10 text-accent rounded-lg">
                                                    {job.role}
                                                </span>
                                                <div className="w-1.5 h-1.5 rounded-full bg-glass-border" />
                                                <span className="text-xs font-bold text-muted">{job.period}</span>
                                            </div>
                                        </div>
                                        <div className="p-4 glass rounded-2xl group-hover:scale-110 transition-transform">
                                            <Zap size={24} className="text-accent" />
                                        </div>
                                    </div>

                                    <p className="text-muted leading-relaxed font-medium mb-10 opacity-80 group-hover:opacity-100 transition-opacity">
                                        {job.description}
                                    </p>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-4 glass rounded-2xl border-accent/10">
                                            <div className="text-[10px] font-black uppercase tracking-widest text-muted mb-2">Focus Area</div>
                                            <div className="text-xs font-black">Full Stack Engineering</div>
                                        </div>
                                        <div className="p-4 glass rounded-2xl border-accent/10">
                                            <div className="text-[10px] font-black uppercase tracking-widest text-muted mb-2">Platform</div>
                                            <div className="text-xs font-black">Enterprise Architecture</div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default About;
