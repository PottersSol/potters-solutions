import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { products } from '../../data/products';

export default function Products() {
  const navigate = useNavigate();

  return (
    <section className="relative w-full py-[120px] px-6 sm:px-12 lg:px-24 bg-[#F7F9FC] border-t border-slate-200 overflow-hidden">
      
      <div className="w-full max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Header Section */}
        <div className="mb-16 text-center space-y-4 max-w-3xl">
          <span className="text-xs font-mono tracking-widest text-[#2E6BFF] uppercase font-semibold block">
            Enterprise Platforms &amp; Products
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif tracking-normal text-[#111827] leading-tight">
            Software Architectures Built for Enterprise Scale
          </h2>
          <p className="text-base text-[#4A5568] font-light leading-relaxed max-w-2xl mx-auto">
            Potters Solutions designs and engineers high-throughput cloud environments, commerce platforms, and data intelligent operating kernels.
          </p>
        </div>

        {/* 3-Column Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {products.map((prod, idx) => (
            <div
              key={prod.name}
              className="group bg-[#FFFFFF] border border-slate-200 rounded shadow-sm hover:border-[#182B8C] hover:-translate-y-1 hover:shadow-md transition-all duration-250 overflow-hidden flex flex-col cursor-pointer text-left"
              onClick={() => navigate('/products')}
            >
              {/* Product Preview Image Block */}
              <div className="w-full aspect-[16/10] bg-slate-900 border-b border-slate-200 flex items-center justify-center relative overflow-hidden">
                <img 
                  src={idx === 0 ? "/assets/images/fotato_mockup.png" : idx === 1 ? "/assets/images/erp_mockup.png" : "/assets/images/analytics_mockup.png"} 
                  alt={prod.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
              </div>

              {/* Card Meta Content Area */}
              <div className="p-8 flex flex-col flex-1 space-y-4">
                
                {/* Product Category Label */}
                <span className="text-[10px] font-mono tracking-widest text-[#2E6BFF] uppercase font-semibold">
                  {prod.badge}
                </span>

                {/* Product Name */}
                <h3 className="text-xl font-bold text-[#111827] tracking-tight font-serif">
                  {prod.name}
                </h3>

                {/* Short Description */}
                <p className="text-xs sm:text-sm text-[#4A5568] font-light leading-relaxed line-clamp-3">
                  {prod.desc}
                </p>

                {/* Feature Tags or Key Capabilities */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
                  {prod.features.slice(0, 3).map((feat) => (
                    <span
                      key={feat}
                      className="flex items-center gap-1.5 text-xs text-[#4A5568] font-medium"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#2E6BFF] shrink-0" />
                      {feat}
                    </span>
                  ))}
                </div>

                {/* View Details arrow block */}
                <div className="flex items-center text-xs font-bold text-[#182B8C] group-hover:text-[#2E6BFF] pt-4 mt-auto transition-colors duration-250">
                  Explore Architecture
                  <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform duration-250 group-hover:translate-x-1" />
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}


