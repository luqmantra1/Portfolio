import { FaRocket, FaCrown, FaLaptopCode } from 'react-icons/fa'

export const SHOW_DISCOUNT = true
export const OFFER_END_DATE = ''

export const formatRM = (amount) => `RM ${amount.toLocaleString('en-US')}`

export const tiers = [
  {
    id: 'basic',
    name: 'Basic',
    tagline: 'Digital Presence',
    badge: 'Starter Package',
    originalPrice: 1899,
    discountedPrice: 1599,
    priceSubtext: 'Starting from / per project',
    highlighted: false,
    icon: FaLaptopCode,
    timeline: '1 - 2 Weeks Delivery',
    description: 'Ideal for small businesses, personal portfolios, and individuals looking to establish a crisp online presence.',
    features: [
      'WordPress / Divi site development',
      'Responsive mobile-first design',
      'Basic SEO & OpenGraph setup',
      'Contact form with email alerts',
      'Up to 5 custom pages',
      'Cross-browser optimization',
      '1-month post-launch technical support'
    ],
    deliverables: 'Complete, turnkey responsive website deployed to your domain.'
  },
  {
    id: 'professional',
    name: 'Professional',
    tagline: 'Custom Web App',
    badge: '⭐ Most Popular / Best Value',
    originalPrice: 4899,
    discountedPrice: 3999,
    priceSubtext: 'Starting from / per project',
    highlighted: true,
    icon: FaRocket,
    timeline: '3 - 5 Weeks Delivery',
    description: 'Tailored for growing startups, corporate client portals, and platforms requiring bespoke logic and secure data.',
    features: [
      'Custom frontend (React.js / Astro)',
      'Robust backend architecture (Laravel)',
      'Relational database architecture (MySQL)',
      'User authentication & Role-Based Access Control (RBAC)',
      'Standard security setup (CSRF, XSS, rate limiting)',
      'Dynamic dashboards & RESTful API endpoints',
      '3-month post-launch warranty & performance tuning'
    ],
    deliverables: 'Scalable, modern custom web application with source code and API documentation.'
  },
  {
    id: 'premium',
    name: 'Premium',
    tagline: 'Enterprise Solution',
    badge: 'High Security & DevOps',
    originalPrice: 8900,
    discountedPrice: 7490,
    priceSubtext: 'Starting from / enterprise deployment',
    highlighted: false,
    icon: FaCrown,
    timeline: '6 - 10 Weeks Delivery',
    description: 'Enterprise-grade systems engineered for high traffic, strict compliance, automated DevOps, and rock-solid Linux hardening.',
    features: [
      'Full-stack custom system (Frontend + Backend + Database)',
      'Advanced Linux server deployment (Docker / CI-CD setup)',
      'Automated 24/7 monitoring integration (Checkmk)',
      'Comprehensive server hardening & security audit',
      'JumpServer & bastion host configuration',
      'Automated database backups & disaster recovery workflow',
      'Priority enterprise SLA & 6-month dedicated technical support'
    ],
    deliverables: 'Production-ready enterprise ecosystem containerized, monitored, and fully hardened.'
  }
]
