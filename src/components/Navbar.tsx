import { useState, useEffect } from 'react';
import { Menu, X, Code, Globe, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { data } from '../data';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center py-6">
            <motion.div
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                className={`glass-pill px-6 py-2 flex items-center justify-between w-[95%] max-w-4xl transition-all duration-500 ${scrolled ? 'bg-black/40 py-3 shadow-2xl' : 'bg-transparent'
                    }`}
            >
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center font-black text-white text-sm shadow-lg shadow-primary/20">
                        S
                    </div>
                    <span className="font-heading font-black text-base tracking-tighter hidden sm:block uppercase">Srinath.dev</span>
                </div>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center justify-end flex-grow gap-12">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="nav-link text-xs font-bold uppercase tracking-widest text-muted hover:text-white"
                        >
                            {link.name}
                        </a>
                    ))}
                    <div className="h-4 w-[1px] bg-glass-border mx-2" />
                    <div className="flex items-center gap-4">
                        <a href={data.links.github} target="_blank" rel="noopener noreferrer" className="p-2 glass rounded-full text-muted hover:text-primary transition-all">
                            <Code size={16} />
                        </a>
                        <a href={data.links.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 glass rounded-full text-muted hover:text-primary transition-all">
                            <Globe size={16} />
                        </a>
                    </div>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden">
                    <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-muted hover:text-white transition-colors">
                        {isOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </motion.div>

            {/* Mobile Nav Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="absolute top-24 left-6 right-6 md:hidden z-50"
                    >
                        <div className="glass p-8 rounded-3xl flex flex-col gap-6 shadow-2xl">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-2xl font-black uppercase tracking-tighter text-muted hover:text-primary transition-colors"
                                >
                                    {link.name}
                                </a>
                            ))}
                            <div className="pt-6 border-t border-glass-border flex gap-8">
                                <a href={data.links.github} className="text-muted hover:text-primary transition-all scale-125"><Code size={24} /></a>
                                <a href={data.links.linkedin} className="text-muted hover:text-primary transition-all scale-125"><Globe size={24} /></a>
                                <a href={`mailto:${data.email}`} className="text-muted hover:text-primary transition-all scale-125"><Mail size={24} /></a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
