import React from 'react';
import { Github, Linkedin, FileText, Mail } from 'lucide-react';

const Hero = () => {
    return (
        <div className="py-20 md:py-28 max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#2D2A26] mb-4">
                Sai Akash Bathini
            </h1>
            <h2 className="text-xl md:text-2xl font-medium text-stone-700 mb-6 flex flex-col gap-2">
                <span>Machine Learning Engineer</span>
            </h2>
            <div className="mb-10 p-5 rounded-md border border-amber-600/20 bg-amber-600/5">
                <p className="text-base text-stone-600 leading-relaxed font-medium">
                    <strong className="text-[#2D2A26]">What I'm looking for:</strong> Machine Learning Engineer roles focused on scalable multimodal systems and LLM infrastructure. Interested in GenAI, distributed inference, and applied ML systems.
                </p>
            </div>
            <p className="text-lg md:text-xl text-stone-600 mb-10 leading-relaxed max-w-2xl">
                I build production ML systems across RAG pipelines, multimodal inference, and real-time decision systems with a strong emphasis on reliability, latency, and system design.
            </p>

            <div className="flex flex-wrap gap-4">
                <a href="https://github.com/akashbathini" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-stone-700 bg-[#FAF9F6] border border-[#EAE3DB] rounded-md hover:bg-[#F2EFE9] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-600 focus:ring-offset-[#FAF9F6] transition-colors">
                    <Github className="w-4 h-4" />
                    GitHub
                </a>
                <a href="https://www.linkedin.com/in/akashbathini/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-stone-700 bg-[#FAF9F6] border border-[#EAE3DB] rounded-md hover:bg-[#F2EFE9] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-600 focus:ring-offset-[#FAF9F6] transition-colors">
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                </a>
                <a href="/Sai_Akash_Bathini_Resume.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-stone-700 bg-[#FAF9F6] border border-[#EAE3DB] rounded-md hover:bg-[#F2EFE9] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-600 focus:ring-offset-[#FAF9F6] transition-colors">
                    <FileText className="w-4 h-4" />
                    Resume
                </a>
                <a href="mailto:bathini.s@northeastern.edu" className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-stone-700 bg-[#FAF9F6] border border-[#EAE3DB] rounded-md hover:bg-[#F2EFE9] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-600 focus:ring-offset-[#FAF9F6] transition-colors">
                    <Mail className="w-4 h-4" />
                    Email
                </a>
            </div>
        </div>
    );
};

export default Hero;
