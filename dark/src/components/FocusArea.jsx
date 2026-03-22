import React from 'react';
import { Target, Zap, Server, Code } from 'lucide-react';

const focusAreas = [
    {
        icon: <Target className="w-5 h-5" />,
        title: "Scalable ML systems",
        description: "Designing end-to-end architectures that can handle production loads reliably."
    },
    {
        icon: <Zap className="w-5 h-5" />,
        title: "Low-latency inference pipelines",
        description: "Optimizing retrieval, ranking, and generation flows for real-time applications."
    },
    {
        icon: <Server className="w-5 h-5" />,
        title: "Distributed system design",
        description: "Building stateful, robust orchestration layers to manage complex ML workflows."
    },
    {
        icon: <Code className="w-5 h-5" />,
        title: "Translating ML research",
        description: "Bridging the gap between theoretical models and practical, deployed systems."
    }
];

const FocusArea = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
            {focusAreas.map((area, idx) => (
                <div key={idx} className="flex gap-4 p-5 rounded-lg border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/20 transition-all">
                    <div className="flex-shrink-0 text-blue-500 mt-1">
                        {area.icon}
                    </div>
                    <div>
                        <h4 className="font-bold text-white text-base mb-1">{area.title}</h4>
                        <p className="text-gray-400 font-normal leading-relaxed text-sm">
                            {area.description}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default FocusArea;
