import { Mail, Globe, Code, ArrowUp, Send } from 'lucide-react';
import { data } from '../data';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="relative pt-24 pb-12 overflow-hidden">
            <div className="section-container !py-0">
                <div className="flex flex-col lg:flex-row justify-between items-center gap-12 pb-16 border-b border-glass-border">
                    <div className="text-center lg:text-left">
                        <div className="flex items-center justify-center lg:justify-start gap-4 mb-6">
                            <div className="w-12 h-12 gradient-bg rounded-2xl flex items-center justify-center font-black text-white text-xl">
                                S
                            </div>
                            <span className="font-heading font-black text-2xl tracking-tighter uppercase">Srinath.dev</span>
                        </div>
                        <p className="text-muted font-medium max-w-sm leading-relaxed opacity-80 uppercase text-[10px] tracking-[0.2em]">
                            Engineering the next generation of digital excellence <br /> with AI and elite full-stack architectures.
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={scrollToTop}
                            className="p-6 glass rounded-[2rem] text-primary hover:bg-primary hover:text-white transition-all hover:-translate-y-2 group shadow-2xl"
                        >
                            <ArrowUp size={28} className="group-hover:animate-bounce" />
                        </button>
                    </div>

                    <div className="flex gap-4">
                        {[
                            { icon: <Code size={20} />, link: data.links.github },
                            { icon: <Globe size={20} />, link: data.links.linkedin },
                            { icon: <Mail size={20} />, link: `mailto:${data.email}` },
                            { icon: <Send size={20} />, link: '#' },
                        ].map((social, i) => (
                            <a
                                key={i}
                                href={social.link}
                                className="p-5 glass rounded-3xl text-muted hover:text-primary transition-all hover:-translate-y-1 hover:border-primary/30"
                            >
                                {social.icon}
                            </a>
                        ))}
                    </div>
                </div>

                <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black uppercase tracking-[0.3em] text-muted opacity-60">
                    <p>© {new Date().getFullYear()} SRINATH D. ALL RIGHTS RESERVED.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-foreground transition-colors">Privacy Protocol</a>
                        <a href="#" className="hover:text-foreground transition-colors">Service Standards</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
