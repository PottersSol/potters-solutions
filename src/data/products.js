import { ShoppingBag, Layers3, AlertOctagon } from 'lucide-react';

export const products = [
  {
    name: 'FOTATO',
    badge: 'Digital Commerce Platform',
    desc: 'A next-generation multi-vendor digital commerce ecosystem supporting food delivery, pharmacy, retail marketplace operations, merchant onboarding, logistics, and AI-powered analytics.',
    features: [
      'Multi Vendor Marketplace',
      'Food & Pharmacy',
      'Merchant Dashboard',
      'Logistics Management',
      'AI Analytics'
    ],
    icon: ShoppingBag,
  },
  {
    name: 'Potters ERP',
    badge: 'Enterprise Business Platform',
    desc: 'An all-in-one enterprise operating platform for CRM, HRMS, Finance, Product Management, Project Management, Service Desk, and team collaboration.',
    features: [
      'CRM',
      'HRMS',
      'Finance',
      'Project Management',
      'Service Desk'
    ],
    icon: Layers3,
  },
  {
    name: 'India Analytics Error System',
    badge: 'AI Data Intelligence',
    desc: 'An enterprise AI platform for real-time monitoring, API intelligence, anomaly detection, error tracking, predictive insights, and intelligent business analytics.',
    features: [
      'Data Monitoring',
      'API Intelligence',
      'Error Detection',
      'AI Insights',
      'Predictive Analytics'
    ],
    icon: AlertOctagon,
  }
];
