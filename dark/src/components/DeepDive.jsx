import React from 'react';
import { ArrowRight, Activity, ArrowDown } from 'lucide-react';

const DeepDive = () => {
    return (
        <div className="border border-white/10 rounded-lg overflow-hidden bg-black mb-8">
            <div className="p-6 border-b border-white/10 bg-white/[0.02] flex items-center justify-between">
                <div>
                    <h3 className="text-xl font-bold text-white mb-2">Deep Dive: Multimodal RAG Pipeline</h3>
                    <p className="text-gray-400 font-medium text-sm">Architecture & Request Flow</p>
                </div>
            </div>

            <div className="p-6">

                {/* Simple text-based architecture diagram */}
                <div className="mb-10 p-6 bg-white/[0.02] rounded-md border border-white/10 overflow-x-auto">
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
                        <Activity className="w-4 h-4 text-blue-500" />
                        System Architecture
                    </h4>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-sm font-mono text-gray-400 min-w-max">
                        <div className="bg-black border border-white/10 px-4 py-3 rounded text-center shadow-sm w-40">
                            <span className="block font-bold text-white mb-1">Client API</span>
                            REST / WebSockets
                        </div>

                        <ArrowRight className="hidden md:block w-5 h-5 text-gray-600" />
                        <ArrowDown className="md:hidden w-5 h-5 text-gray-600" />

                        <div className="bg-black border text-blue-400 border-blue-500/30 px-4 py-3 rounded text-center shadow-sm w-48 relative">
                            <span className="block font-bold mb-1 border-b border-blue-500/30 pb-1 w-full relative left-1/2 -ml-24 px-2">FastAPI Backend</span>
                            Orchestration Layer
                        </div>

                        <ArrowRight className="hidden md:block w-5 h-5 text-gray-600" />
                        <ArrowDown className="md:hidden w-5 h-5 text-gray-600" />

                        <div className="flex flex-col gap-3">
                            <div className="bg-black border border-white/10 px-4 py-3 rounded text-center shadow-sm w-48">
                                <span className="block font-bold text-white mb-1">Qdrant Vector DB</span>
                                Multimodal Retrival
                            </div>
                            <div className="bg-black border border-white/10 px-4 py-3 rounded text-center shadow-sm w-48">
                                <span className="block font-bold text-white mb-1">Llama 3 / CLIP</span>
                                Inference Endpoints
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div>
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Request Flow</h4>
                        <ol className="relative border-l border-white/10 ml-3 space-y-6">
                            <li className="pl-6 relative">
                                <span className="absolute w-3 h-3 bg-blue-500 rounded-full -left-1.5 top-1 ring-4 ring-black"></span>
                                <h5 className="font-medium text-white text-sm mb-1">1. Query Ingestion</h5>
                                <p className="text-gray-400 text-sm">Client submits query (image + text) via FastAPI endpoint. Input validated and normalized.</p>
                            </li>
                            <li className="pl-6 relative">
                                <span className="absolute w-3 h-3 bg-gray-600 rounded-full -left-1.5 top-1 ring-4 ring-black"></span>
                                <h5 className="font-medium text-white text-sm mb-1">2. Embedding Generation</h5>
                                <p className="text-gray-400 text-sm">Parallelized calls to CLIP for image embeddings and text model for dense semantic vectors.</p>
                            </li>
                            <li className="pl-6 relative">
                                <span className="absolute w-3 h-3 bg-gray-600 rounded-full -left-1.5 top-1 ring-4 ring-black"></span>
                                <h5 className="font-medium text-white text-sm mb-1">3. Hybrid Retrieval</h5>
                                <p className="text-gray-400 text-sm">Similarity search across Qdrant collections. Re-ranking top-k results based on weighted multimodal scoring.</p>
                            </li>
                            <li className="pl-6 relative">
                                <span className="absolute w-3 h-3 bg-gray-600 rounded-full -left-1.5 top-1 ring-4 ring-black"></span>
                                <h5 className="font-medium text-white text-sm mb-1">4. Generation & Streaming</h5>
                                <p className="text-gray-400 text-sm">Context injected into Llama 3 prompt. Token streaming initiated back to client for perceived latency reduction.</p>
                            </li>
                        </ol>
                    </div>

                    <div className="space-y-8">
                        <div>
                            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Bottlenecks & Mitigations</h4>
                            <div className="space-y-4">
                                <div className="bg-white/[0.02] border border-white/10 p-4 rounded text-sm">
                                    <strong className="block text-white mb-1">Bottleneck: Inference Latency</strong>
                                    <p className="text-gray-400">Multimodal embedding generation added ~400ms overhead blocking retrieval.</p>
                                    <p className="text-blue-300 mt-2 font-medium bg-blue-500/10 inline-block px-2 py-1 rounded text-xs">Fix: Decoupled embedding servers, batch inputs.</p>
                                </div>
                                <div className="bg-white/[0.02] border border-white/10 p-4 rounded text-sm">
                                    <strong className="block text-white mb-1">Bottleneck: Connection Pooling</strong>
                                    <p className="text-gray-400">FastAPI async workers exhausted Qdrant connection pools under high concurrent load.</p>
                                    <p className="text-blue-300 mt-2 font-medium bg-blue-500/10 inline-block px-2 py-1 rounded text-xs">Fix: Implemented PgBouncer-style connection proxy.</p>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Scaling Strategy</h4>
                            <ul className="text-sm text-gray-400 space-y-2">
                                <li className="flex items-start">
                                    <span className="text-emerald-500 mr-2 mt-1">■</span>
                                    <span>Stateless API layer horizontally auto-scales on CPU utilization.</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-emerald-500 mr-2 mt-1">■</span>
                                    <span>GPU inference nodes scaled via custom queue-depth metrics, decoupled from web workers.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default DeepDive;
