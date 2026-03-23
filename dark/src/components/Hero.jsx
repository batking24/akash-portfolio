import React from 'react';
import { Github, Linkedin, FileText, Mail } from 'lucide-react';

const Hero = () => {
    return (
        <div className="py-20 md:py-28 max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
                Sai Akash Bathini
            </h1>
            <h2 className="text-xl md:text-2xl font-medium text-gray-400 mb-6 flex flex-col gap-2">
                <span>Machine Learning Engineer</span>
            </h2>
            <div className="mb-10 p-5 rounded-md border border-blue-500/20 bg-blue-500/5">
                <p className="text-base text-gray-300 leading-relaxed font-medium">
                    <strong className="text-white">What I'm looking for:</strong> Machine Learning Engineer roles focused on scalable multimodal systems and LLM infrastructure. Interested in GenAI, distributed inference, and applied ML systems.
                </p>
            </div>
            <p className="text-lg md:text-xl text-gray-400 mb-10 leading-relaxed max-w-2xl">
                I build production ML systems across RAG pipelines, multimodal inference, and real-time decision systems with a strong emphasis on reliability, latency, and system design.
            </p>

            <div className="flex flex-wrap gap-4">
                <a href="https://github.com/akashbathini" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-gray-300 bg-black border border-white/10 rounded-md hover:bg-white/5 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-black transition-colors">
                    <Github className="w-4 h-4" />
                    GitHub
                </a>
                <a href="https://www.linkedin.com/in/akashbathini/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-gray-300 bg-black border border-white/10 rounded-md hover:bg-white/5 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-black transition-colors">
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                </a>
                <a href="/Sai_Akash_Bathini_Resume.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-gray-300 bg-black border border-white/10 rounded-md hover:bg-white/5 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-black transition-colors">
                    <FileText className="w-4 h-4" />
                    Resume
                </a>
                <a href="mailto:bathini.s@northeastern.edu" className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-gray-300 bg-black border border-white/10 rounded-md hover:bg-white/5 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-black transition-colors">
                    <Mail className="w-4 h-4" />
                    Email
                </a>
            </div>
        </div>
    );
};

export default Hero;

