import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone, Globe, Code, ArrowRight } from 'lucide-react';
import { data } from '../data';

const Contact = () => {
    const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        setTimeout(() => setStatus('success'), 1500);
    };

    return (
        <section id="contact" className="section-container relative">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative z-10"
                >
                    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass border border-glass-border mb-8">
                        <Mail size={14} className="text-secondary" />
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted">Ready for Collision</span>
                    </div>

                    <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter leading-none">
                        Let's <span className="gradient-text">Sync</span> Up.
                    </h2>

                    <p className="text-muted font-medium text-lg leading-relaxed mb-12 opacity-80">
                        Have a project that requires extreme technical depth? I'm currently open to innovative collaborations and engineering leadership roles.
                    </p>

                    <div className="space-y-6">
                        {[
                            { icon: <Mail />, label: 'Email', val: data.email, link: `mailto:${data.email}` },
                            { icon: <Phone />, label: 'Phone', val: data.phone, link: `tel:${data.phone}` },
                            { icon: <MapPin />, label: 'Location', val: 'Coimbatore, India', link: '#' },
                        ].map((item, i) => (
                            <a
                                key={i}
                                href={item.link}
                                className="glass p-6 rounded-3xl flex items-center gap-6 group hover:translate-x-2 transition-all duration-500 max-w-sm"
                            >
                                <div className="p-4 bg-primary/10 rounded-2xl text-primary group-hover:scale-110 transition-transform">
                                    {item.icon}
                                </div>
                                <div>
                                    <div className="text-[10px] font-black uppercase text-muted tracking-widest leading-none mb-2">{item.label}</div>
                                    <div className="text-sm font-black">{item.val}</div>
                                </div>
                            </a>
                        ))}
                    </div>

                    <div className="mt-12 flex gap-4">
                        <a href={data.links.github} className="p-4 glass rounded-2xl text-muted hover:text-white transition-all hover:-translate-y-2">
                            <Code size={24} />
                        </a>
                        <a href={data.links.linkedin} className="p-4 glass rounded-2xl text-muted hover:text-white transition-all hover:-translate-y-2">
                            <Globe size={24} />
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="relative"
                >
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent blur-3xl rounded-full" />
                    <div className="glass p-12 rounded-[4rem] relative overflow-hidden backdrop-blur-3xl shadow-2xl border-white/5">
                        {status === 'success' ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center py-20"
                            >
                                <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
                                    <Send size={32} />
                                </div>
                                <h3 className="text-3xl font-black mb-4">Transmission Recieved.</h3>
                                <p className="text-muted font-bold text-sm uppercase tracking-widest">I'll reach out across the wire soon.</p>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="space-y-6">
                                    <div className="relative group">
                                        <input
                                            type="text"
                                            required
                                            className="w-full bg-black/40 border border-glass-border px-8 py-6 rounded-3xl text-sm font-bold focus:outline-none focus:border-primary transition-all placeholder:text-muted/50"
                                            placeholder="YOUR FULL NAME"
                                        />
                                        <div className="absolute right-8 top-1/2 -translate-y-1/2 text-muted/30 group-focus-within:text-primary transition-colors">
                                            <ArrowRight size={20} />
                                        </div>
                                    </div>
                                    <input
                                        type="email"
                                        required
                                        className="w-full bg-black/40 border border-glass-border px-8 py-6 rounded-3xl text-sm font-bold focus:outline-none focus:border-primary transition-all placeholder:text-muted/50"
                                        placeholder="EMAIL ADDRESS"
                                    />
                                    <textarea
                                        rows={4}
                                        required
                                        className="w-full bg-black/40 border border-glass-border px-8 py-6 rounded-3xl text-sm font-bold focus:outline-none focus:border-primary transition-all placeholder:text-muted/50 resize-none"
                                        placeholder="HOW CAN WE INNOVATE TOGETHER?"
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={status === 'sending'}
                                    className="w-full btn-elite btn-elite-primary items-center justify-center py-6 text-sm uppercase tracking-[0.2em]"
                                >
                                    {status === 'sending' ? 'Transmitting...' : 'Send Signal'} <Send size={20} />
                                </button>
                            </form>
                        )}
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default Contact;
