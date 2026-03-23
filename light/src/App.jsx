import React from 'react'
import Hero from './components/Hero'
import Section from './components/Section'
import ProjectCard from './components/ProjectCard'
import FocusArea from './components/FocusArea'

const projects = [
  {
    title: "Multimodal RAG System for Production Workflows",
    tldr: "Designed and deployed a distributed multimodal RAG system for real-time inference.",
    credibility: "Built for internal knowledge extraction across 1M+ documents.",
    problem: "Existing support workflows lacked contextual retrieval for both text and images, requiring <100ms P99 latency. Off-the-shelf systems couldn't handle multimodal alignment with real-time execution speeds.",
    architecture: ["Client → FastAPI Gateway", "Async Queue (n8n)", "Dual Encoder (CLIP + Llama-3)", "Qdrant (HNSW index, cosine)", "Top-K Retrieval + Re-ranking", "LLM Streaming (vLLM)", "Feedback Loop (Logging)"],
    techStack: ["FastAPI", "Docker", "Qdrant", "vLLM", "CLIP", "Python"],
    keyChallenges: [
      "Reduced retrieval latency by optimizing HNSW parameters and batching embedding calls under concurrent load.",
      "Designed shared embedding space calibration between CLIP and text encoders to improve cross-modal retrieval precision.",
      "Orchestrated event-driven stateful pipelines seamlessly across variable input sizes."
    ],
    tradeoff: "Increasing retrieval depth improved recall but introduced latency spikes beyond 80ms, requiring dynamic top-K tuning based on load.",
    scale: "Handled ~200 req/sec with ~1M embeddings stored in Qdrant.",
    results: [
      { metric: "50ms", label: "P99 Latency @ ~200 concurrent reqs" },
      { metric: "15%", label: "Increase in end-to-end task completion" },
      { metric: "10k+", label: "Processed multimodal documents daily" }
    ],
    codeLink: "https://github.com/akashbathini"
  },
  {
    title: "BBox-Level OCR Pipeline (Qwen2-VL + OLMoCR)",
    tldr: "Built a scalable vision-language OCR pipeline for structured document reconstruction.",
    credibility: "Evaluated on EEBO-TCP benchmark (~90k samples).",
    problem: "Standard text extraction fails on severely degraded or structurally complex documents, destroying semantic flow and generating high error propagation.",
    architecture: ["Parallel Image Batching", "Page Segmentation", "BBox Extraction", "Qwen2-VL / OLMoCR", "Semantic Assembly Pipeline", "Semantic Verification"],
    techStack: ["Qwen2-VL", "LoRA", "PyTorch", "Parallel Inference", "Python"],
    keyChallenges: [
      "Scaled parallel inference across 50,000+ bounding boxes rapidly by decoupling feature extraction from visual-language modeling.",
      "Overcame severe image noise and missing context (lacunae) by implementing domain-adaptive LoRA checkpoints.",
      "Optimized memory footprint versus inference speed for large high-resolution document processing."
    ],
    tradeoff: "Higher resolution inputs improved accuracy but required aggressive batching to avoid GPU memory bottlenecks.",
    scale: "Processed 90k+ high-resolution historical images with <1.2s avg latency per page.",
    results: [
      { metric: "5.5%", label: "Edit distance on EEBO-TCP dataset (~90k samples)" },
      { metric: "96.7%", label: "Semantic reconstruction accuracy" },
      { metric: "16x", label: "Concurrency scale via optimized workers" }
    ],
    codeLink: "https://github.com/akashbathini/OlmOCR"
  },
  {
    title: "EnVibeOS — Layered ML Reasoning System",
    tldr: "Architected a stateful ML system separating language generation from longitudinal reasoning for interpretable decision support.",
    credibility: "Tested across extensive real-world ambiguous conversational scenarios.",
    problem: "Standard LLM applications lack structured reasoning across long contexts, relying on brittle context windows rather than sustained state modeling over time.",
    architecture: ["Event-Driven API Layer", "Graph-based State Store", "Constraint Solver", "Reasoning Engine", "LLM Generation", "Latent Belief Update"],
    techStack: ["LLMs", "Stateful Modeling", "Graph DB", "Python API", "React"],
    keyChallenges: [
      "Decoupled fast text generation from deep long-term reasoning to ensure latency goals remained unaffected.",
      "Engineered graph-based latent state tracking (nodes=beliefs, edges=dependencies) to eliminate LLM state hallucinations.",
      "Developed reasoning layer as a rigorous constraint solver executing before downstream generation."
    ],
    tradeoff: "Strict constraint validation improved consistency but reduced generation flexibility, requiring fallback heuristics.",
    scale: "Tested across 5,000+ simulated multi-turn conversational sessions.",
    results: [
      { metric: "50+ Turns", label: "Zero-shot logical consistency maintained" },
      { metric: "100%", label: "Decoupled safety/reasoning validation" },
      { metric: "System-First", label: "Robust graph-backed memory persistence" }
    ],
    codeLink: "https://github.com/akashbathini/EnVibe-Agents"
  }
];

const SelectedImpact = () => (
  <div className="mb-20 mt-4">
    <h3 className="text-sm font-bold text-[#2D2A26] uppercase tracking-wider mb-6 pb-2 border-b border-[#EAE3DB]">Selected Impact</h3>
    <ul className="space-y-4">
      <li className="flex items-start">
        <span className="text-amber-600 mr-3 mt-1 font-bold">»</span>
        <span className="text-[#5A554D] leading-relaxed">Built multimodal RAG system with <strong>50ms P99 latency</strong> serving real-time workflows under heavy concurrent load.</span>
      </li>
      <li className="flex items-start">
        <span className="text-amber-600 mr-3 mt-1 font-bold">»</span>
        <span className="text-[#5A554D] leading-relaxed">Achieved <strong>5.5% edit distance</strong> on historical OCR reconstruction using the complex EEBO-TCP dataset (~90k samples).</span>
      </li>
      <li className="flex items-start">
        <span className="text-amber-600 mr-3 mt-1 font-bold">»</span>
        <span className="text-[#5A554D] leading-relaxed">Improved end-to-end task completion by <strong>+15%</strong> through context-aware retrieval and feedback optimization.</span>
      </li>
      <li className="flex items-start">
        <span className="text-amber-600 mr-3 mt-1 font-bold">»</span>
        <span className="text-[#5A554D] leading-relaxed">Deployed production ML pipelines systematically using <strong>Docker, CI/CD, and scalable cloud infrastructure (GCP/AWS).</strong></span>
      </li>
    </ul>
  </div>
);

function App() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] selection:bg-amber-100 selection:text-amber-900">
      <main className="max-w-4xl mx-auto px-6 sm:px-8">

        <Hero />

        <SelectedImpact />

        <Section title="Top Systems Deep Dive" className="border-t border-[#EAE3DB]">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </Section>

        <Section title="Production Experience" className="border-t border-[#EAE3DB] pt-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
            <div className="p-6 rounded-lg border border-[#EAE3DB] bg-white hover:shadow-sm transition-all">
              <h4 className="font-bold text-[#2D2A26] text-base mb-3 border-b border-[#EAE3DB] pb-2">Infrastructure & ML Ops</h4>
              <ul className="space-y-3 text-sm text-[#5A554D]">
                <li className="flex items-start"><span className="text-amber-600 mr-2">✓</span>Dockerized inference pipelines for scalable deployment.</li>
                <li className="flex items-start"><span className="text-amber-600 mr-2">✓</span>CI/CD workflows ensuring stable continuous integration.</li>
                <li className="flex items-start"><span className="text-amber-600 mr-2">✓</span>Cloud deployment environments across GCP & AWS.</li>
                <li className="flex items-start"><span className="text-amber-600 mr-2">✓</span>Event-driven architecture using n8n for orchestration.</li>
              </ul>
            </div>
            <div className="p-6 rounded-lg border border-[#EAE3DB] bg-white hover:shadow-sm transition-all">
              <h4 className="font-bold text-[#2D2A26] text-base mb-3 border-b border-[#EAE3DB] pb-2">System Design Focus</h4>
              <ul className="space-y-3 text-sm text-[#5A554D]">
                <li className="flex items-start"><span className="text-emerald-600 mr-2">↳</span>Decoupling generation from reasoning layers.</li>
                <li className="flex items-start"><span className="text-emerald-600 mr-2">↳</span>Minimizing latency via concurrent processing.</li>
                <li className="flex items-start"><span className="text-emerald-600 mr-2">↳</span>Optimizing memory overhead for large VLM/LLM models.</li>
                <li className="flex items-start"><span className="text-emerald-600 mr-2">↳</span>Focusing on fault tolerance & interpretability.</li>
              </ul>
            </div>
          </div>
        </Section>

        <Section title="Research Work" className="border-t border-[#EAE3DB]">
          <div className="space-y-8 pb-20">
            <div className="border border-[#EAE3DB] rounded-lg p-6 bg-[#F2EFE9]/30">
              <h4 className="font-bold text-[#2D2A26] text-lg mb-1">OCR Interpretability & Complex Layouts</h4>
              <p className="text-sm font-medium text-[#8C877D] mb-4">Northeastern University (NEU) + UCSD</p>
              <div className="space-y-3">
                <p className="text-sm text-[#5A554D] leading-relaxed"><strong className="text-[#2D2A26]">Problem:</strong> Vision-language models hallucinate on historical documents with severe structural damage and lacunae.</p>
                <p className="text-sm text-[#5A554D] leading-relaxed"><strong className="text-[#2D2A26]">Contribution:</strong> Developed a bbox-level parallel inference pipeline identifying semantic failure modes, enabling programmatic analysis of OCR degradation.</p>
                <p className="text-sm text-amber-700 font-medium mt-2 bg-amber-100 inline-block px-3 py-1 rounded-md">Status: Preparing Submission</p>
              </div>
            </div>

            <div className="border border-[#EAE3DB] rounded-lg p-6 bg-[#F2EFE9]/30">
              <h4 className="font-bold text-[#2D2A26] text-lg mb-1">LLM Reasoning under Uncertainty</h4>
              <p className="text-sm font-medium text-[#8C877D] mb-4">Boston University (BU)</p>
              <div className="space-y-3">
                <p className="text-sm text-[#5A554D] leading-relaxed"><strong className="text-[#2D2A26]">Problem:</strong> LLMs fail consistently when required to maintain stateful logical consistency across long time horizons.</p>
                <p className="text-sm text-[#5A554D] leading-relaxed"><strong className="text-[#2D2A26]">Contribution:</strong> Formulated structured evaluation approaches to benchmark zero-shot reasoning degradation in open-source LLMs under partial observability.</p>
                <p className="text-sm text-amber-700 font-medium mt-2 bg-amber-100 inline-block px-3 py-1 rounded-md">Status: Ongoing Research</p>
              </div>
            </div>
          </div>
        </Section>

        <Section title="Engineering Approach" className="border-t border-[#EAE3DB]">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pb-20">
            <div className="p-5 border border-[#EAE3DB] rounded-lg bg-white text-center hover:border-[#D5CFC7] transition-all">
              <span className="block text-2xl mb-3">⚙️</span>
              <h5 className="text-[#2D2A26] font-bold text-sm mb-2">System-First</h5>
              <p className="text-xs text-[#5A554D]">Architecting resilient foundations, not just wrappers.</p>
            </div>
            <div className="p-5 border border-[#EAE3DB] rounded-lg bg-white text-center hover:border-[#D5CFC7] transition-all">
              <span className="block text-2xl mb-3">⚖️</span>
              <h5 className="text-[#2D2A26] font-bold text-sm mb-2">Tradeoff-Driven</h5>
              <p className="text-xs text-[#5A554D]">Balancing latency vs depth, precision vs recall.</p>
            </div>
            <div className="p-5 border border-[#EAE3DB] rounded-lg bg-white text-center hover:border-[#D5CFC7] transition-all">
              <span className="block text-2xl mb-3">⚡</span>
              <h5 className="text-[#2D2A26] font-bold text-sm mb-2">Latency & Scale</h5>
              <p className="text-xs text-[#5A554D]">Optimizing inference speed for real-time viability.</p>
            </div>
            <div className="p-5 border border-[#EAE3DB] rounded-lg bg-white text-center hover:border-[#D5CFC7] transition-all">
              <span className="block text-2xl mb-3">🌉</span>
              <h5 className="text-[#2D2A26] font-bold text-sm mb-2">Research to Prod</h5>
              <p className="text-xs text-[#5A554D]">Translating complex research systems into scalable, production-ready pipelines with clear tradeoffs and reliability guarantees.</p>
            </div>
          </div>
          <div className="mt-8 text-center px-4 pb-12">
            <h4 className="text-sm font-bold text-[#5A554D] mb-4 uppercase tracking-widest">What I Care About</h4>
            <div className="flex flex-wrap justify-center gap-4 text-xs font-semibold text-[#8C877D]">
              <span className="bg-white border border-[#EAE3DB] px-4 py-2 rounded-md">Building systems that degrade gracefully under load</span>
              <span className="bg-white border border-[#EAE3DB] px-4 py-2 rounded-md">Minimizing hallucination structurally</span>
              <span className="bg-white border border-[#EAE3DB] px-4 py-2 rounded-md">Designing for observability and feedback loops</span>
            </div>
          </div>
        </Section>

      </main>
    </div>
  )
}

export default App
