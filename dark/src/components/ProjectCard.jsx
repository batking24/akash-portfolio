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
        <div className="border border-white/10 rounded-lg overflow-hidden bg-black mb-12 hover:border-white/20 transition-all">
            <div className="p-6 border-b border-white/10 bg-white/[0.02] flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div>
                    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
                    <p className="text-gray-400 font-medium text-sm leading-relaxed max-w-2xl mt-1">
                        {tldr}
                    </p>
                    {credibility && (
                        <p className="inline-block mt-3 px-3 py-1 bg-white/5 border border-white/10 rounded-md text-xs font-semibold text-gray-300">
                            🛡 {credibility}
                        </p>
                    )}
                </div>
                {codeLink && (
                    <a href={codeLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-gray-300 bg-white/5 border border-white/10 rounded-md hover:bg-white/10 hover:text-white transition-colors flex-shrink-0">
                        <Github className="w-4 h-4" />
                        Code / App
                    </a>
                )}
            </div>

            <div className="p-6 md:p-8">

                <div className="mb-8">
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Problem</h4>
                    <p className="text-sm text-gray-400 leading-relaxed max-w-3xl">{problem}</p>
                </div>

                {architecture && architecture.length > 0 && (
                    <FlowDiagram steps={architecture} />
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 mb-8">
                    <div>
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Tech Stack</h4>
                        <div className="flex flex-wrap gap-2">
                            {techStack.map((tech, idx) => (
                                <span key={idx} className="px-3 py-1 text-xs font-bold text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-full">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Key Challenges Executed</h4>
                        <ul className="space-y-3">
                            {keyChallenges.map((item, idx) => (
                                <li key={idx} className="text-sm text-gray-400 flex items-start">
                                    <span className="text-gray-500 mr-2 mt-0.5">↳</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {(scale || tradeoff) && (
                    <div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-8 p-5 bg-white/[0.02] border border-white/10 rounded-lg">
                        {scale && (
                            <div>
                                <h5 className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-2">Scale Context</h5>
                                <p className="text-sm text-gray-300 leading-relaxed font-medium">{scale}</p>
                            </div>
                        )}
                        {tradeoff && (
                            <div>
                                <h5 className="text-xs font-bold uppercase tracking-wider text-amber-500 mb-2">Engineering Tradeoff</h5>
                                <p className="text-sm text-gray-300 leading-relaxed font-medium">{tradeoff}</p>
                            </div>
                        )}
                    </div>
                )}

                <div className="pt-8 border-t border-white/10">
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-6">High-Signal Metrics</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        {results.map((result, idx) => (
                            <div key={idx} className="bg-white/[0.02] border border-white/10 p-5 rounded-lg flex flex-col items-center justify-center text-center shadow-inner hover:bg-white/[0.04] transition-colors">
                                <span className="text-3xl font-extrabold text-emerald-400 mb-2">{result.metric}</span>
                                <span className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold">{result.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ProjectCard;
