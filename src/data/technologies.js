import { Monitor, Terminal, Cloud, Sparkles, Workflow, Database } from 'lucide-react';

export const techClusters = [
  {
    name: 'Frontend',
    icon: Monitor,
    desc: 'Scalable interface engineering and responsive client-side architectures.',
    tags: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Flutter'],
  },
  {
    name: 'Backend',
    icon: Terminal,
    desc: 'High-performance server services and custom API engines.',
    tags: ['Node.js', 'Express', 'Python', 'Java', 'REST APIs', 'GraphQL'],
  },
  {
    name: 'Cloud',
    icon: Cloud,
    desc: 'Cloud-native infrastructure and containerized configuration.',
    tags: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Terraform'],
  },
  {
    name: 'AI & Data',
    icon: Sparkles,
    desc: 'Machine learning, large language models, and vector database engines.',
    tags: ['OpenAI', 'Machine Learning', 'TensorFlow', 'LLMs', 'RAG', 'Vector Databases'],
  },
  {
    name: 'DevOps',
    icon: Workflow,
    desc: 'Continuous delivery integration pipelines and observability logs.',
    tags: ['GitHub Actions', 'Jenkins', 'CI/CD', 'Monitoring', 'Prometheus', 'Grafana'],
  },
  {
    name: 'Database',
    icon: Database,
    desc: 'Secure data management systems, caching layers, and database clusters.',
    tags: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Firebase', 'Supabase'],
  },
];
