import React from 'react';
import { Github, Linkedin, FileText, Mail } from 'lucide-react';

const Hero = () => {
    return (
        <div className="py-20 md:py-28 max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#2D2A26] mb-4">
                Sai Akash Bathini
            </h1>
            <h2 className="text-xl md:text-2xl font-medium text-stone-700 mb-6">
                ML Systems Engineer
            </h2>
            <p className="text-lg md:text-xl text-stone-600 mb-6 leading-relaxed">
                ML Systems Engineer building scalable, low-latency machine learning infrastructure and distributed pipelines for real-world applications.
            </p>
            <p className="text-base text-stone-500 mb-10 leading-relaxed max-w-2xl bg-[#F2EFE9] p-4 rounded-md border border-[#EAE3DB]">
                Focused on production ML systems across RAG pipelines, multimodal inference, and real-time decision systems with strong emphasis on reliability, latency, and system design.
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
