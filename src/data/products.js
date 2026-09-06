import { Layers, AlertOctagon, ShoppingBag } from 'lucide-react';

export const products = [
  {
    id: 'nova',
    brand: 'POTTERS',
    name: 'POTTERS NOVA',
    title: 'NOVA',
    subtitle: 'The Intelligent Enterprise Platform',
    badge: 'AI Enterprise Platform',
    themeColor: '#2457D6',
    accentColor: '#3B82F6',
    desc: 'An AI-native, cloud ERP platform that unifies Finance, HR, CRM, Supply Chain and Operations on a single connected data backbone.',
    bullets: [
      '12 Integrated Modules',
      'AI Embedded by Default',
      'Real-time Insights',
      'Multi-entity & Multi-country',
      'Cloud-native & Secure'
    ],
    features: [
      'Finance & Accounting',
      'CRM & Sales Pipelines',
      'HRMS & People Intelligence',
      'Supply Chain & Logistics',
      'Autonomous Operations'
    ],
    ctaText: 'Explore NOVA',
    path: '/products#nova',
    icon: Layers,
  },
  {
    id: 'aura',
    brand: 'POTTERS',
    name: 'POTTERS AURA AI™',
    title: 'AURA AI™',
    subtitle: 'The Intelligent Data Control Layer',
    badge: 'AI Data Intelligence',
    themeColor: '#059669',
    accentColor: '#10B981',
    desc: 'Transform raw, fragmented data into trusted intelligence with AI-powered analytics, anomaly detection and explainable insights.',
    stackLayers: [
      { name: 'Ingest', desc: 'APIs, Portals, DBs, CSVs' },
      { name: 'Normalize', desc: 'Quality, Model, Metadata' },
      { name: 'Intelligence', desc: 'AI, Correlations, Anomaly' },
      { name: 'Alert & Act', desc: 'Dashboards, APIs, Workflows' }
    ],
    pipelineSteps: [
      { name: 'Observe', icon: 'eye' },
      { name: 'Understand', icon: 'brain' },
      { name: 'Correlate', icon: 'git-merge' },
      { name: 'Predict', icon: 'trending-up' },
      { name: 'Act', icon: 'zap' }
    ],
    features: [
      'Automated Ingestion & ETL',
      'Real-time Anomaly Detection',
      'API Error Correlation',
      'Explainable Root Cause AI',
      'Automated Incident Dispatch'
    ],
    ctaText: 'Explore AURA AI',
    path: '/products#aura',
    icon: AlertOctagon,
  },
  {
    id: 'fotato',
    brand: 'ECOSYSTEM',
    name: 'FOTATO',
    title: 'FOTATO',
    subtitle: 'The Digital Commerce Ecosystem',
    badge: 'Digital Commerce Platform',
    themeColor: '#F59E0B',
    accentColor: '#FBBF24',
    desc: 'Scalable, multi-vendor digital commerce platforms for food, pharmacy, hyperlocal and marketplace businesses.',
    bullets: [
      'Multi-vendor Architecture',
      'Omnichannel Experience',
      'Partner & Order Management',
      'Payments & Logistics',
      'Analytics & Growth'
    ],
    features: [
      'Multi-Vendor Marketplace',
      'Food & Pharmacy Quick-Commerce',
      'Merchant & Rider Onboarding',
      'Hyperlocal Route Optimization',
      'Real-time Financial Settlement'
    ],
    ctaText: 'Explore FOTATO',
    path: '/products#fotato',
    icon: ShoppingBag,
  }
];
