import React from 'react'
import Hero from './components/Hero'
import Section from './components/Section'
import ProjectCard from './components/ProjectCard'
import DeepDive from './components/DeepDive'
import FocusArea from './components/FocusArea'

const projects = [
  {
    title: "Multimodal RAG System for Production Workflows",
    tldr: "Built a distributed multimodal RAG system handling real-time queries with low-latency retrieval and feedback-driven optimization.",
    problem: "Existing support workflows lacked contextual retrieval and real-time feedback integration, resulting in inconsistent responses and delayed operational insights.",
    systemDesign: [
      "FastAPI backend for serving inference APIs",
      "Qdrant vector database for semantic retrieval",
      "Llama3 for response generation",
      "CLIP for multimodal embeddings",
      "n8n for event-driven workflow orchestration",
      "Feedback storage for continuous learning loops"
    ],
    whatIBuilt: [
      "End-to-end RAG pipeline architecture",
      "Retrieval + ranking + generation system",
      "Real-time API layer with feedback integration",
      "Production deployment with Docker + CI/CD"
    ],
    scaleComplexity: [
      "Concurrent event-driven workflows",
      "Stateful pipeline orchestration",
      "Low-latency retrieval and generation",
      "Multimodal embedding alignment"
    ],
    results: [
      "Reduced response latency and improved contextual relevance in production workflows",
      "Enabled real-time feedback-driven retrieval updates",
      "Deployed system supporting concurrent event-driven pipelines"
    ],
    tradeoffs: [
      "Chose Qdrant over FAISS for persistence and scalability",
      "Balanced retrieval depth vs latency",
      "Managed embedding richness vs inference speed"
    ],
    whyItMatters: "Demonstrates ability to design and deploy real-time ML systems with production constraints."
  },
  {
    title: "BBox-Level OCR Pipeline (Qwen2-VL + OLMoCR)",
    tldr: "Engineered a high-resolution vision-language OCR pipeline for historical document reconstruction and semantic error analysis.",
    problem: "Standard OCR pipelines fail on historical documents with missing text (lacunae) and complex layouts, leading to high semantic error propagation.",
    systemDesign: [
      "Page segmentation into bounding boxes",
      "Qwen2-VL / OLMoCR for vision-language OCR",
      "LoRA fine-tuning for domain adaptation",
      "Batch processing pipelines with parallel execution",
      "Evaluation pipeline using edit distance and semantic metrics"
    ],
    whatIBuilt: [
      "Bbox-level inference architecture",
      "Multi-threaded image processing pipeline",
      "LoRA fine-tuning workflows for domain adaptation",
      "Custom evaluation metrics for semantic accuracy"
    ],
    scaleComplexity: [
      "High-resolution document processing",
      "Parallel inference across bounding boxes",
      "Handling noisy and incomplete data",
      "Model adaptation under domain constraints"
    ],
    results: [
      "Achieved ~5.5% edit distance on complex historical texts",
      "Improved semantic reconstruction of missing document features",
      "Enabled programmatic interpretability analysis of OCR failures"
    ],
    tradeoffs: [
      "Accuracy vs throughput in bbox granularity",
      "Model size vs inference latency",
      "Fine-tuning depth vs generalization"
    ],
    whyItMatters: "Showcases expertise in adapting and deploying large vision-language models for specialized, high-noise data."
  },
  {
    title: "EnVibeOS — Layered ML Reasoning System",
    tldr: "Architected a stateful ML system separating language generation from longitudinal reasoning for interpretable decision support.",
    problem: "LLM systems often lack structured reasoning, interpretability, and consistency when handling evolving user context and partial observability.",
    systemDesign: [
      "Separation of generation layer and reasoning layer",
      "Latent state modeling for user context",
      "Longitudinal state updates across interactions",
      "Constraint-based decision system",
      "Modular pipeline for ingestion (text, voice, context)"
    ],
    whatIBuilt: [
      "Decoupled generation and reasoning architecture",
      "Latent-state longitudinal inference mechanisms",
      "Automated evaluation metrics for safety",
      "End-to-end system design and deployment setup"
    ],
    scaleComplexity: [
      "Stateful longitudinal inference",
      "Partial observability handling",
      "Real-time decision pipelines",
      "Multi-modal input integration"
    ],
    results: [
      "Established interpretable belief updates across sessions",
      "Drove consistency in longitudinal model interactions",
      "Delivered foundation for a resilient product ecosystem"
    ],
    tradeoffs: [
      "Flexibility vs control in reasoning constraints",
      "Interpretability vs model autonomy",
      "Latency vs depth of reasoning"
    ],
    whyItMatters: "Highlights experience in building robust, stateful LLM architectures beyond simple wrapper applications."
  }
];

function App() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] selection:bg-amber-100 selection:text-amber-900">
      <main className="max-w-4xl mx-auto px-6 sm:px-8">

        <Hero />

        <Section title="Selected Systems" className="border-t border-[#EAE3DB]">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </Section>

        <Section className="border-t border-[#EAE3DB] pt-16">
          <details className="group">
            <summary className="flex items-center justify-between cursor-pointer list-none p-4 bg-[#F2EFE9]/50 border border-[#EAE3DB] rounded-lg hover:bg-[#F2EFE9] transition-colors">
              <h2 className="text-sm font-bold text-[#2D2A26] uppercase tracking-wider">System Deep Dive (Optional)</h2>
              <span className="transition group-open:rotate-180">
                <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
              </span>
            </summary>
            <div className="pt-6">
              <DeepDive />
            </div>
          </details>
        </Section>

        <Section title="What I Focus On" className="border-t border-[#EAE3DB]">
          <FocusArea />
        </Section>

      </main>
    </div>
  )
}

export default App
