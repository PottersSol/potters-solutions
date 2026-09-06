import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, UserCheck, DollarSign, BarChart3, 
  Factory, Briefcase, GitBranch, Truck, Layers 
} from 'lucide-react';

const MODULES = [
  { id: 'hr', label: 'HR', icon: Users, angle: -90, labelOffset: 'bottom' },
  { id: 'crm', label: 'CRM', icon: UserCheck, angle: -50, labelOffset: 'right' },
  { id: 'finance', label: 'Finance', icon: DollarSign, angle: -10, labelOffset: 'right' },
  { id: 'analytics', label: 'Analytics', icon: BarChart3, angle: 30, labelOffset: 'right' },
  { id: 'manufacturing', label: 'Manufacturing', icon: Factory, angle: 75, labelOffset: 'bottom' },
  { id: 'projects', label: 'Projects', icon: Briefcase, angle: 120, labelOffset: 'bottom' },
  { id: 'chain', label: 'Chain Mgmt', icon: GitBranch, angle: 165, labelOffset: 'left' },
  { id: 'scm', label: 'SCM', icon: Truck, angle: 205, labelOffset: 'left' },
  { id: 'erp', label: 'ERP', icon: Layers, angle: 245, labelOffset: 'left' },
];

export default function NovaVisual() {
  const [activeNode, setActiveNode] = useState(null);

  const cx = 150;
  const cy = 145;
  const radius = 96;

  return (
    <div className="relative w-full aspect-square max-w-[280px] sm:max-w-[300px] mx-auto flex items-center justify-center select-none overflow-visible">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-radial from-blue-600/25 via-transparent to-transparent rounded-full filter blur-xl pointer-events-none" />

      {/* SVG Circuit Canvas */}
      <svg 
        viewBox="0 0 300 290" 
        className="w-full h-full overflow-visible"
      >
        <defs>
          {/* Radial gradient for central glow */}
          <radialGradient id="novaCoreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0" />
          </radialGradient>

          {/* Linear gradient for connecting lines */}
          <linearGradient id="novaLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0.2" />
          </linearGradient>

          {/* Glow filter */}
          <filter id="glowEffect" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer Orbit Track */}
        <circle 
          cx={cx} 
          cy={cy} 
          r={radius} 
          fill="none" 
          stroke="#1E3A8A" 
          strokeWidth="1" 
          strokeDasharray="4 4" 
          className="opacity-50"
        />

        {/* Inner Orbit Track */}
        <circle 
          cx={cx} 
          cy={cy} 
          r={radius - 28} 
          fill="none" 
          stroke="#3B82F6" 
          strokeWidth="0.75" 
          strokeDasharray="2 4" 
          className="opacity-40 animate-spin"
          style={{ animationDuration: '40s', transformOrigin: 'center' }}
        />

        {/* Connecting Lines from Center to each Node */}
        {MODULES.map((mod) => {
          const rad = (mod.angle * Math.PI) / 180;
          const x = cx + radius * Math.cos(rad);
          const y = cy + radius * Math.sin(rad);
          const isActive = activeNode === mod.id;

          return (
            <g key={mod.id}>
              {/* Static Line */}
              <line
                x1={cx}
                y1={cy}
                x2={x}
                y2={y}
                stroke={isActive ? '#60A5FA' : '#1E40AF'}
                strokeWidth={isActive ? '2' : '1'}
                className="transition-colors duration-200"
              />

              {/* Pulsing Signal Dot traveling outward */}
              <motion.circle
                r={isActive ? 2.5 : 1.5}
                fill={isActive ? '#93C5FD' : '#60A5FA'}
                filter="url(#glowEffect)"
                animate={{
                  cx: [cx, x],
                  cy: [cy, y],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: ((mod.angle + 180) / 360) * 2,
                }}
              />
            </g>
          );
        })}

        {/* Rotating Radar Sweep Cone */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        >
          <line
            x1={cx}
            y1={cy}
            x2={cx + radius}
            y2={cy}
            stroke="url(#novaLineGrad)"
            strokeWidth="1.5"
            opacity="0.7"
          />
        </motion.g>

        {/* Central Core Circles */}
        <circle cx={cx} cy={cy} r="38" fill="url(#novaCoreGlow)" />
        
        {/* Pulsing Sonar Ring */}
        <motion.circle
          cx={cx}
          cy={cy}
          r="30"
          fill="none"
          stroke="#60A5FA"
          strokeWidth="1"
          animate={{
            r: [30, 44, 30],
            opacity: [0.6, 0, 0.6],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Center Core Node */}
        <circle
          cx={cx}
          cy={cy}
          r="28"
          fill="#0B1B3D"
          stroke="#3B82F6"
          strokeWidth="1.75"
          className="shadow-inner"
        />

        {/* Center Text */}
        <text
          x={cx}
          y={cy - 3}
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="'Inter', sans-serif"
          fontWeight="800"
          fontSize="9"
          letterSpacing="0.1em"
        >
          NOVA
        </text>
        <text
          x={cx}
          y={cy + 8}
          textAnchor="middle"
          fill="#93C5FD"
          fontFamily="'Inter', sans-serif"
          fontWeight="700"
          fontSize="7"
          letterSpacing="0.12em"
        >
          AI CORE
        </text>
      </svg>

      {/* Orbiting Module Node Buttons */}
      {MODULES.map((mod) => {
        const rad = (mod.angle * Math.PI) / 180;
        const leftPercent = ((cx + radius * Math.cos(rad)) / 300) * 100;
        const topPercent = ((cy + radius * Math.sin(rad)) / 290) * 100;
        const isActive = activeNode === mod.id;

        const IconComponent = mod.icon;

        return (
          <div
            key={mod.id}
            onMouseEnter={() => setActiveNode(mod.id)}
            onMouseLeave={() => setActiveNode(null)}
            className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
            style={{
              left: `${leftPercent}%`,
              top: `${topPercent}%`,
            }}
          >
            {/* Node circle */}
            <div 
              className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center border transition-all duration-200 ${
                isActive 
                  ? 'bg-blue-600 border-white text-white shadow-[0_0_12px_rgba(59,130,246,0.8)] scale-110' 
                  : 'bg-[#0B1B3D] border-blue-500/40 text-blue-300 hover:border-blue-400 hover:text-white'
              }`}
            >
              <IconComponent className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </div>

            {/* Node label */}
            <span 
              className={`absolute left-1/2 -translate-x-1/2 text-[8px] sm:text-[9px] font-semibold whitespace-nowrap transition-colors duration-200 pointer-events-none ${
                mod.angle > 45 && mod.angle < 135 ? 'top-full mt-0.5' : 'top-full mt-0.5'
              } ${
                isActive ? 'text-white font-bold drop-shadow' : 'text-blue-300/80 group-hover:text-white'
              }`}
            >
              {mod.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

