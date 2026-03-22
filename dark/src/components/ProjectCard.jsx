import React from 'react';

const ProjectCard = ({
    title,
    tldr,
    problem,
    systemDesign,
    whatIBuilt,
    scaleComplexity,
    results,
    tradeoffs,
    whyItMatters
}) => {
    return (
        <div className="border border-white/10 rounded-lg overflow-hidden bg-black mb-8 hover:shadow-lg hover:border-white/20 transition-all">
            <div className="p-6 border-b border-white/10 bg-white/[0.02]">
                <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
                <p className="text-gray-400 font-medium text-sm leading-relaxed">
                    <strong className="text-blue-500 font-bold uppercase tracking-wider text-xs mr-2 bg-blue-500/10 px-2 py-1 rounded">TL;DR</strong>
                    {tldr}
                </p>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">

                <div className="space-y-6">
                    <div>
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Problem</h4>
                        <p className="text-sm text-gray-400 leading-relaxed">{problem}</p>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">System Design</h4>
                        <ul className="space-y-2">
                            {systemDesign.map((item, idx) => (
                                <li key={idx} className="text-sm text-gray-400 flex items-start">
                                    <span className="text-blue-500 mr-2 mt-1">•</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">What I Built</h4>
                        <ul className="space-y-2">
                            {whatIBuilt.map((item, idx) => (
                                <li key={idx} className="text-sm text-gray-400 flex items-start">
                                    <span className="text-blue-500 mr-2 mt-1">•</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="space-y-6 md:border-l md:border-white/10 md:pl-12">

                    <div>
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Scale / Complexity</h4>
                        <ul className="space-y-2">
                            {scaleComplexity.map((item, idx) => (
                                <li key={idx} className="text-sm text-gray-400 flex items-start">
                                    <span className="text-gray-600 mr-2 mt-1">↳</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Results</h4>
                        <ul className="space-y-2">
                            {results.map((item, idx) => (
                                <li key={idx} className="text-sm text-gray-400 flex items-start">
                                    <span className="text-emerald-500 mr-2 mt-1">✓</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="bg-white/[0.02] -mx-6 -mt-2 p-6 md:mx-0 md:bg-transparent md:p-0 md:mt-0">
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Tradeoffs</h4>
                        <ul className="space-y-2">
                            {tradeoffs.map((item, idx) => (
                                <li key={idx} className="text-sm text-gray-400 flex items-start">
                                    <span className="text-amber-500 mr-2 font-mono text-xs mt-1">{'<->'}</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Why It Matters Footer */}
            <div className="px-6 py-4 bg-white/[0.02] border-t border-white/10">
                <p className="text-sm text-gray-400">
                    <strong className="text-white font-bold mr-2">Why it matters:</strong>
                    {whyItMatters}
                </p>
            </div>
        </div>
    );
};

export default ProjectCard;
