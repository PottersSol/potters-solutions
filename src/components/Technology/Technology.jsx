import React from 'react';
import { motion } from 'framer-motion';
import { techClusters } from '../../data/technologies';
import SectionTitle from '../ui/SectionTitle';

export default function Technology() {
  return (
    <section className="relative w-full py-[100px] px-6 sm:px-12 lg:px-24 bg-[#10246F] border-t border-white/10 overflow-hidden">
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
            eyebrow="Technology Ecosystem"
            title="Engineering with Modern Enterprise Tech"
            description="Potters Solutions leverages battle-tested technologies to build scalable enterprise platforms, AI-powered applications, cloud-native systems, and digital products."
            align="center"
            theme="dark"
          />
        </div>

        {/* Technology cluster compartments */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {techClusters.map((cluster) => {
            const ClusterIcon = cluster.icon;
            return (
              <div
                key={cluster.name}
                className="group relative p-6 rounded border border-white/10 bg-[#182B8C] flex flex-col space-y-4 hover:-translate-y-1 hover:border-white/30 transition-all duration-300 text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded bg-[#0B132B] border border-white/15 text-white">
                    <ClusterIcon className="w-4 h-4 text-[#2E6BFF]" />
                  </div>
                  <span className="text-sm font-semibold tracking-wider text-white font-mono uppercase">
                    {cluster.name}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1.5 w-full">
                  {cluster.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono text-white/90 bg-[#0B132B] border border-white/15 px-2.5 py-0.5 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="text-xs text-white/70 font-light leading-relaxed">
                  {cluster.desc}
                </p>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}


