import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Server, BrainCircuit, Database, CloudCog, ShieldCheck } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import techVideo from '../../assets/tech_infrastructure.mp4';

const techLayers = [
  {
    layer: "Layer 01",
    name: "Experience & Interface Layer",
    desc: "Ultra-performant web interfaces, micro-frontends, design systems, and offline-sync native mobile clients.",
    icon: Layers,
    tags: ["React 19", "Next.js", "TypeScript", "Tailwind CSS", "Flutter", "GraphQL"]
  },
  {
    layer: "Layer 02",
    name: "Application & Microservices Layer",
    desc: "Distributed event-driven backend services, low-latency API gateways, and asynchronous worker queues.",
    icon: Server,
    tags: ["Node.js", "Go / Golang", "Python", "gRPC", "Kafka", "Redis"]
  },
  {
    layer: "Layer 03",
    name: "AI & Intelligence Layer",
    desc: "Private enterprise LLM kernels, vector database indexing, automated cognitive pipelines, and real-time telemetry models.",
    icon: BrainCircuit,
    tags: ["PyTorch", "Hugging Face", "LangChain", "Pinecone", "Ollama", "FastAPI"]
  },
  {
    layer: "Layer 04",
    name: "Data & Storage Layer",
    desc: "ACID compliant relational stores, multi-zone distributed databases, time-series analytical telemetry engines.",
    icon: Database,
    tags: ["PostgreSQL", "MongoDB", "ClickHouse", "TimescaleDB", "Snowflake", "dbt"]
  },
  {
    layer: "Layer 05",
    name: "Cloud & Infrastructure Layer",
    desc: "Multi-cloud Kubernetes clusters, automated Terraform infrastructure-as-code, and serverless compute nodes.",
    icon: CloudCog,
    tags: ["AWS", "Azure", "Kubernetes (EKS/AKS)", "Terraform", "Docker", "GitOps"]
  },
  {
    layer: "Layer 06",
    name: "Security & Observability Layer",
    desc: "Zero-trust network gating, continuous SOC2 / ISO compliance auditing, APM monitoring, and automated SRE alerting.",
    icon: ShieldCheck,
    tags: ["Datadog", "Prometheus", "Grafana", "OpenTelemetry", "WAF", "Zero-Trust"]
  }
];

export default function Technology() {
  return (
    <section id="technology-stack" className="relative w-full py-24 px-6 sm:px-12 lg:px-24 bg-[#07101F] text-white border-b border-white/10 overflow-hidden">
      
      {/* Tech Infrastructure Video Background - Zoomed Out & Centered for clean atmospheric depth */}
      <div className="absolute inset-0 z-0 pointer-events-none mix-blend-screen opacity-40 flex items-center justify-center overflow-hidden">
        <video 
          src={techVideo} 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-contain scale-95 sm:scale-100 max-h-[600px] drop-shadow-[0_0_50px_rgba(36,87,214,0.25)]" 
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-[#07101F] via-transparent to-[#07101F] pointer-events-none z-0 opacity-80" />
      <div className="absolute inset-0 bg-grid-dark pointer-events-none opacity-30 z-0" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center"
      >
        {/* Section Header */}
        <div className="mb-16">
          <SectionTitle 
            eyebrow="Technology Architecture"
            title="Layered Enterprise Technology Ecosystem"
            description="We build on battle-tested frameworks, cloud infrastructure, and modern AI pipelines structured across layered enterprise standards."
            align="center"
            theme="dark"
          />
        </div>

        {/* 6 Layer Compartments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {techLayers.map((cluster, idx) => {
            const ClusterIcon = cluster.icon;
            return (
              <motion.div
                key={cluster.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="group relative p-7 rounded-xl border border-white/15 bg-[#0C1628]/90 backdrop-blur-md flex flex-col space-y-4 hover:-translate-y-1.5 hover:border-[#159EBA]/60 hover:bg-[#111E36] transition-all duration-200 text-left shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono tracking-widest text-[#159EBA] font-bold uppercase bg-[#159EBA]/15 px-2.5 py-0.5 rounded border border-[#159EBA]/30">
                    {cluster.layer}
                  </span>
                  <div className="p-2 rounded-md bg-white/5 border border-white/10 text-[#93C5FD]">
                    <ClusterIcon className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="text-base font-bold tracking-tight text-white font-sans">
                  {cluster.name}
                </h3>

                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  {cluster.desc}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10 w-full mt-auto">
                  {cluster.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono text-slate-300 bg-white/5 border border-white/10 px-2 py-0.5 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
