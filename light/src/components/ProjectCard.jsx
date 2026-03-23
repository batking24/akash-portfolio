import React from 'react';
import { Github } from 'lucide-react';
import FlowDiagram from './FlowDiagram';

const ProjectCard = ({
    title,
    tldr,
    credibility,
    problem,
    architecture,
    techStack,
    keyChallenges,
    tradeoff,
    scale,
    results,
    codeLink
}) => {
    return (
        <div className="border border-[#EAE3DB] rounded-lg overflow-hidden bg-white mb-12 hover:shadow-sm hover:border-[#D5CFC7] transition-all">
            <div className="p-6 border-b border-[#EAE3DB] bg-[#F2EFE9]/30 flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div>
                    <h3 className="text-xl font-bold text-[#2D2A26] mb-3">{title}</h3>
                    <p className="text-[#5A554D] font-medium text-sm leading-relaxed max-w-2xl mt-1">
                        {tldr}
                    </p>
                    {credibility && (
                        <p className="inline-block mt-3 px-3 py-1 bg-white border border-[#EAE3DB] rounded-md text-xs font-semibold text-[#5A554D] shadow-sm">
                            🛡 {credibility}
                        </p>
                    )}
                </div>
                {codeLink && (
                    <a href={codeLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-[#5A554D] bg-white border border-[#EAE3DB] rounded-md hover:bg-[#F2EFE9] hover:text-[#2D2A26] transition-colors flex-shrink-0">
                        <Github className="w-4 h-4" />
                        Code / App
                    </a>
                )}
            </div>

            <div className="p-6 md:p-8">

                <div className="mb-8">
                    <h4 className="text-sm font-bold text-[#2D2A26] uppercase tracking-wider mb-3">Problem</h4>
                    <p className="text-sm text-[#5A554D] leading-relaxed max-w-3xl">{problem}</p>
                </div>

                {architecture && architecture.length > 0 && (
                    <FlowDiagram steps={architecture} />
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 mb-8">
                    <div>
                        <h4 className="text-sm font-bold text-[#2D2A26] uppercase tracking-wider mb-4">Tech Stack</h4>
                        <div className="flex flex-wrap gap-2">
                            {techStack.map((tech, idx) => (
                                <span key={idx} className="px-3 py-1 text-xs font-bold text-amber-900 bg-amber-100 border border-amber-200 rounded-full">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold text-[#2D2A26] uppercase tracking-wider mb-4">Key Challenges Executed</h4>
                        <ul className="space-y-3">
                            {keyChallenges.map((item, idx) => (
                                <li key={idx} className="text-sm text-[#5A554D] flex items-start">
                                    <span className="text-[#8C877D] mr-2 mt-0.5">↳</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {(scale || tradeoff) && (
                    <div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-8 p-5 bg-[#FAF9F6] border border-[#EAE3DB] rounded-lg shadow-inner">
                        {scale && (
                            <div>
                                <h5 className="text-xs font-bold uppercase tracking-wider text-emerald-600 mb-2">Scale Context</h5>
                                <p className="text-sm text-[#5A554D] leading-relaxed font-medium">{scale}</p>
                            </div>
                        )}
                        {tradeoff && (
                            <div>
                                <h5 className="text-xs font-bold uppercase tracking-wider text-amber-600 mb-2">Engineering Tradeoff</h5>
                                <p className="text-sm text-[#5A554D] leading-relaxed font-medium">{tradeoff}</p>
                            </div>
                        )}
                    </div>
                )}

                <div className="pt-8 border-t border-[#EAE3DB]">
                    <h4 className="text-sm font-bold text-[#2D2A26] uppercase tracking-wider mb-6">High-Signal Metrics</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        {results.map((result, idx) => (
                            <div key={idx} className="bg-[#F2EFE9]/50 border border-[#EAE3DB] p-5 rounded-lg flex flex-col items-center justify-center text-center shadow-inner hover:bg-[#F2EFE9] transition-colors">
                                <span className="text-3xl font-extrabold text-emerald-600 mb-2">{result.metric}</span>
                                <span className="text-[11px] text-[#5A554D] uppercase tracking-wider font-semibold">{result.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ProjectCard;
