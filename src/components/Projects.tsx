import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Code2, Layers, Binary } from 'lucide-react';
import { data } from '../data';

const ProjectCard = ({ project, images, idx }: { project: any, images: string[], idx: number }) => {
    const [currentImg, setCurrentImg] = useState(0);

    useEffect(() => {
        if (images.length <= 1) return;
        const interval = setInterval(() => {
            setCurrentImg((prev) => (prev + 1) % images.length);
        }, 4000);
        return () => clearInterval(interval);
    }, [images.length]);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2 }}
            className="flex flex-col group cursor-none"
        >
            <div className="relative overflow-hidden rounded-[3rem] mb-10 border border-glass-border shadow-2xl bg-glass h-[450px]">
                <AnimatePresence mode="wait">
                    <motion.img
                        key={images[currentImg]}
                        src={images[currentImg]}
                        alt={project.name}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1 }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s]"
                    />
                </AnimatePresence>

                {/* Image Indicators */}
                {images.length > 1 && (
                    <div className="absolute top-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                        {images.map((_, i) => (
                            <div
                                key={i}
                                className={`h-1 rounded-full transition-all duration-500 ${i === currentImg ? 'w-8 bg-primary' : 'w-2 bg-white/20'}`}
                            />
                        ))}
                    </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-100 flex flex-col justify-end p-12">
                    <div className="flex items-center gap-4 mb-6 translate-y-6 group-hover:translate-y-0 transition-transform duration-700">
                        <span className="text-xs font-black uppercase tracking-widest text-primary border border-primary/30 px-4 py-1.5 rounded-full glass backdrop-blur-md">
                            {project.period}
                        </span>
                        <div className="h-[1px] flex-grow bg-glass-border" />
                    </div>

                    <h3 className="text-4xl md:text-5xl font-black mb-6 group-hover:text-primary transition-colors duration-500">{project.name}</h3>

                    <p className="text-muted font-medium text-sm leading-relaxed mb-8 max-w-sm">
                        {project.description}
                    </p>

                    <div className="flex gap-4">
                        <motion.a
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            href="#"
                            className="p-4 bg-white text-black rounded-2xl hover:bg-primary hover:text-white transition-all shadow-xl"
                        >
                            <Code2 size={24} />
                        </motion.a>
                        <motion.a
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            href="#"
                            className="p-4 glass text-white rounded-2xl hover:bg-primary transition-all shadow-xl"
                        >
                            <ExternalLink size={24} />
                        </motion.a>
                    </div>
                </div>
            </div>

            <div className="px-6">
                <div className="flex flex-wrap gap-4 items-center">
                    {project.tech.split(',').map((t: string) => (
                        <div key={t} className="flex items-center gap-2 group/tag">
                            <Layers size={12} className="text-primary opacity-40 group-hover/tag:opacity-100 transition-opacity" />
                            <span className="text-[10px] font-black text-muted group-hover/tag:text-foreground transition-colors uppercase tracking-widest">
                                {t.trim()}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    const projectImages: { [key: string]: string[] } = {
        INTELCITY: ['/intelcity_1.png', '/intelcity_2.png', '/intelcity_3.png'],
        AGRISHIELD: ['/agrishield.png'],
    };

    return (
        <section id="projects" className="section-container relative overflow-hidden">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-32 text-center lg:text-left"
            >
                <div className="flex items-center justify-center lg:justify-start gap-4 mb-6">
                    <div className="p-3 glass rounded-2xl text-primary">
                        <Binary size={24} />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted">Innovation Portfolio</span>
                </div>
                <h2 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-none">
                    Strategic <br /> <span className="gradient-text">Deployments.</span>
                </h2>
                <div className="h-1.5 w-32 gradient-bg rounded-full hidden lg:block" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
                {data.projects.map((project, idx) => (
                    <ProjectCard
                        key={project.name}
                        project={project}
                        images={projectImages[project.name] || ['/agrishield.png']}
                        idx={idx}
                    />
                ))}
            </div>
        </section>
    );
};

export default Projects;
