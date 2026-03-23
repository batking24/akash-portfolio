import React from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';

const FlowDiagram = ({ steps }) => {
    if (!steps || steps.length === 0) return null;

    return (
        <div className="mb-8 p-6 bg-[#F2EFE9]/50 rounded-md border border-[#EAE3DB] overflow-x-auto">
            <h4 className="text-sm font-bold text-[#2D2A26] uppercase tracking-wider mb-6">
                System Architecture
            </h4>
            <div className="flex flex-col lg:flex-row items-center justify-start lg:justify-center gap-2 lg:gap-4 text-sm font-mono text-[#5A554D] min-w-max">
                {steps.map((step, idx) => (
                    <React.Fragment key={idx}>
                        <div className="bg-white border border-[#EAE3DB] px-4 py-3 rounded text-center shadow-sm min-w-[140px]">
                            <span className="block font-bold text-[#2D2A26] whitespace-nowrap">{step}</span>
                        </div>
                        {idx < steps.length - 1 && (
                            <>
                                <ArrowRight className="hidden lg:block w-5 h-5 text-amber-500/50" />
                                <ArrowDown className="lg:hidden w-5 h-5 text-amber-500/50 my-2" />
                            </>
                        )}
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
};

export default FlowDiagram;
