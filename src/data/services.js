/**
 * Service catalogue — single source of truth for the Services section.
 * Adapted from the service list at evolutioninfosystem.com/services.
 */
export const serviceCategories = [
  {
    id: 'mobile',
    title: 'Mobile App Development',
    icon: 'smartphone',
    intro:
      'Native and cross-platform apps for iPhone, Android, iPad, Apple Watch and Wear OS — engineered for performance, scale and the App Store.',
    services: [
      {
        title: 'iOS App Development',
        description: 'High-performance, secure iOS apps built with Swift and Objective-C for iPhone, iPad and Apple Watch.',
        features: ['iPad App Development', 'Apple Watch Apps', 'iOS Enterprise Apps', 'iOS UI/UX Design', 'App Store Optimization'],
      },
      {
        title: 'Android App Development',
        description: 'Device-optimized Android apps in Kotlin and Java — stable and compatible from budget phones to flagships.',
        features: ['Java Android Development', 'Android Enterprise Apps', 'Android TV & Tablet Apps', 'Google Play Submission', 'Android Maintenance'],
      },
      {
        title: 'Flutter App Development',
        description: 'One Flutter/Dart codebase delivering 60fps experiences across iOS, Android, Web and Desktop.',
        features: ['Flutter Web Apps', 'Flutter Desktop Apps', 'Flutter Enterprise Apps', 'Flutter UI/UX Design', 'Flutter Migration'],
      },
      {
        title: 'React Native App Development',
        description: 'Cost-effective cross-platform apps with near-native performance and up to 90% code sharing.',
        features: ['React Native for Startups', 'Enterprise Apps', 'React Native Migration', 'Maintenance', 'API Integration'],
      },
      {
        title: 'Ionic App Development',
        description: 'Hybrid apps built fast with Angular, React or Vue — ideal for rapid, budget-friendly launches.',
        features: ['Progressive Web Apps', 'Ionic + Angular', 'Ionic + React', 'Capacitor Plugin Dev', 'Cordova Migration'],
      },
      {
        title: 'iPad App Development',
        description: 'Large-screen iPad apps for productivity, Apple Pencil, Stage Manager and enterprise workflows.',
        features: ['Educational iPad Apps', 'Healthcare iPad Apps', 'Retail POS iPad App', 'iPad UI/UX Design', 'Universal Apps'],
      },
      {
        title: 'Wearable App Development',
        description: 'Wear OS and Apple Watch apps for real-time health data, notifications and IoT integration.',
        features: ['Apple Watch Apps', 'Fitness & Health Apps', 'Enterprise Wearables', 'IoT Wearable Apps', 'Companion Apps'],
      },
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    icon: 'globe',
    intro:
      'Custom enterprise web applications, blazing-fast front-ends and conversion-focused commerce — built to perform at scale.',
    services: [
      {
        title: 'Custom Web Application Development',
        description: 'Scalable, secure web apps tailored to your workflows — SaaS platforms, enterprise portals and B2B tools.',
        features: ['SaaS Platform Development', 'B2B & B2C Web Portals', 'API-First Web Apps', 'Web App Security', 'Cloud Deployment'],
      },
      {
        title: 'Front-End Development',
        description: 'Modern interfaces in React, Vue, Angular and Next.js — component-driven, accessible and SEO-ready.',
        features: ['Vue.js Development', 'Angular Development', 'Next.js & Nuxt.js', 'UI Component Libraries', 'Core Web Vitals'],
      },
      {
        title: 'REST API Development & Integrations',
        description: 'Clean, well-documented APIs and third-party integrations connecting your systems seamlessly.',
        features: ['GraphQL APIs', 'Third-Party Integrations', 'Microservices Architecture', 'API Documentation', 'API Security & Testing'],
      },
      {
        title: 'MEAN / MERN Stack Development',
        description: 'Full-stack JavaScript with MongoDB, Express, Angular/React and Node.js — one language end to end.',
        features: ['MERN Stack', 'Node.js Backend', 'MongoDB Design', 'Full-Stack JavaScript', 'Real-Time Web Apps'],
      },
      {
        title: 'LAMP Stack Development',
        description: 'Reliable open-source solutions with PHP, Laravel, WordPress, Drupal and MySQL.',
        features: ['PHP 8.2 / 8.3', 'Laravel 11', 'WordPress 6.x', 'MySQL 8.0', 'Apache 2.4'],
      },
      {
        title: 'E-Commerce Website Development',
        description: 'Conversion-focused stores with seamless checkout and all major payment gateways.',
        features: ['WooCommerce', 'Custom E-Commerce Platforms', 'Headless Commerce', 'Payment Gateways', 'Multi-Vendor Marketplaces'],
      },
      {
        title: 'Web3 & Decentralized Web Services',
        description: 'dApps, smart contracts, DeFi platforms and NFT marketplaces on Ethereum, Polygon and Solana.',
        features: ['Smart Contracts', 'DeFi Platforms', 'NFT Marketplaces', 'DAO Development', 'Web3 Consulting'],
      },
    ],
  },
  {
    id: 'shopify',
    title: 'Shopify Development',
    icon: 'shopping-bag',
    intro:
      'Certified Shopify partners for custom themes, apps, checkout extensions, Shopify Functions and Shopify Plus stores.',
    services: [
      {
        title: 'Custom Shopify Theme Development',
        description: 'Pixel-perfect, brand-aligned themes built with Liquid — Shopify 2.0 ready and mobile-first.',
        features: ['Shopify 2.0 Themes', 'Liquid Templates', 'Mobile-First Design', 'Speed Optimization', 'App Block Integration'],
      },
      {
        title: 'Shopify App Development',
        description: 'Private and public apps built around your exact business logic, with Polaris UI.',
        features: ['Public Apps', 'App Store Ready Apps', 'Polaris UI Components', 'Shopify CLI', 'App Monetization'],
      },
      {
        title: 'Shopify Theme Customization',
        description: 'Enhance your existing theme with custom sections, metafields and conversion improvements.',
        features: ['Metafield Implementation', 'Dynamic Content', 'Conversion Optimization', 'Speed Improvements', 'Mobile UX Fixes'],
      },
      {
        title: 'Shopify Checkout Extensions',
        description: 'Upsells, custom fields and trust badges using Shopify’s modern extensibility APIs.',
        features: ['Post-Purchase Extensions', 'Custom Fields', 'Checkout Upsells', 'Order Summary', 'Thank You Page'],
      },
      {
        title: 'Shopify Functions',
        description: 'Custom discount, payment, cart, delivery and fulfillment logic at Shopify’s core.',
        features: ['Payment Filtering', 'Cart Transformation', 'Shipping Customization', 'Fulfillment Rules', 'B2B Pricing Logic'],
      },
      {
        title: 'Shopify Custom App Development',
        description: 'Apps built exclusively for your store using the Admin API (REST and GraphQL).',
        features: ['Private Apps', 'Admin API Access', 'Webhook Integration', 'Product Data Management', 'Custom Reporting'],
      },
    ],
  },
  {
    id: 'erp-crm',
    title: 'Custom ERP & CRM',
    icon: 'database',
    intro:
      'Tailor-made ERP and CRM systems designed around your actual processes — not generic templates you have to adapt to.',
    services: [
      {
        title: 'Custom ERP Solutions',
        description: 'Unify inventory, production, procurement, finance, HR and reporting in one platform.',
        features: ['Distribution ERP', 'Finance & Accounting', 'HR & Payroll', 'Inventory Management', 'Multi-Location ERP'],
      },
      {
        title: 'Custom CRM Systems',
        description: 'Lead management, pipeline tracking, automation and analytics matched to how your team sells.',
        features: ['Lead Management', 'CRM Automation', 'Customer Analytics', 'Email Integration', 'Mobile CRM App'],
      },
      {
        title: 'Business Process Automation',
        description: 'Automate approvals, data entry, reporting and cross-system communication.',
        features: ['Document Processing', 'Approval Workflows', 'Data Entry Automation', 'Report Automation', 'AI-Powered Automation'],
      },
      {
        title: 'Third-Party System Integrations',
        description: 'Connect your ERP/CRM with payment gateways, accounting, logistics and communication tools.',
        features: ['Payment Gateways', 'Tally / Xero / QuickBooks', 'Logistics APIs', 'Communication Platforms', 'API Middleware'],
      },
      {
        title: 'ERP for Manufacturing',
        description: 'Shop-floor ERP for scheduling, BOM, quality control, procurement and financial reporting.',
        features: ['Bill of Materials', 'Quality Control', 'Procurement', 'Inventory Tracking', 'Financial Reporting'],
      },
    ],
  },
  {
    id: 'microsoft',
    title: 'Microsoft Development',
    icon: 'layout',
    intro: 'Enterprise-grade applications on the Microsoft stack — secure, scalable and Azure-ready.',
    services: [
      {
        title: 'ASP.NET Web Development',
        description: 'Secure, fast ASP.NET Core applications with Azure deployment and full CI/CD automation.',
        features: ['Razor Pages', 'ASP.NET Web API', 'Azure Deployment', 'SignalR Real-Time', 'Identity & Auth'],
      },
      {
        title: '.NET Application Development',
        description: 'Robust desktop, web and cloud .NET 8 apps integrated with Microsoft 365 and Azure.',
        features: ['Desktop Applications', 'WPF / MAUI Apps', 'Azure Functions', 'Background Services', 'Microsoft 365 Integration'],
      },
      {
        title: 'Microsoft Dynamics CRM',
        description: 'Dynamics 365 CRM customized for your sales pipelines and business workflows.',
        features: ['Custom Entities & Workflows', 'Power Automate', 'Power BI Integration', 'Dynamics 365 Setup', 'Third-Party Integration'],
      },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    icon: 'cloud',
    intro: 'Design, build and manage cloud infrastructure and delivery pipelines on AWS, Azure and GCP.',
    services: [
      {
        title: 'Cloud Architecture & Infrastructure Design',
        description: 'Future-proof architectures designed for scale, availability, security and cost efficiency.',
        features: ['Azure Architecture', 'Google Cloud (GCP)', 'Multi-Region Setup', 'High Availability', 'Security Architecture'],
      },
      {
        title: 'Cloud Consulting & Migration',
        description: 'Low-downtime migration from on-premise or legacy cloud, with a post-migration roadmap.',
        features: ['Migration Planning', 'Lift & Shift', 'Re-architecture', 'Data Migration', 'Post-Migration Optimization'],
      },
      {
        title: 'CI/CD Pipeline & DevOps Automation',
        description: 'Automated build, test and deploy with GitHub Actions, Jenkins, Terraform, Docker and Kubernetes.',
        features: ['GitHub Actions', 'Docker', 'Kubernetes', 'Terraform IaC', 'Automated Testing'],
      },
      {
        title: 'Cloud Cost Optimization',
        description: 'FinOps implementation, rightsizing and spend tracking against business value.',
        features: ['Azure Cost Management', 'Reserved Instances', 'Spot Instance Strategy', 'FinOps', 'Cost Monitoring'],
      },
      {
        title: 'Disaster Recovery & Backup',
        description: 'Backup and recovery strategies with defined RTO/RPO objectives and tested failover.',
        features: ['RTO/RPO Strategy', 'Automated Backups', 'Cross-Region Replication', 'Recovery Testing', 'Business Continuity'],
      },
    ],
  },
  {
    id: 'cms',
    title: 'CMS Development',
    icon: 'layout',
    intro: 'CMS websites that rank, load fast and can be updated by your marketing team without a developer.',
    services: [
      {
        title: 'WordPress Development',
        description: 'SEO-friendly WordPress sites, custom plugins, WooCommerce and headless WordPress.',
        features: ['Plugin Development', 'WooCommerce', 'Headless WordPress', 'WordPress SEO', 'Performance Tuning'],
      },
      {
        title: 'Drupal Development',
        description: 'Secure, scalable Drupal for content-heavy platforms and enterprise portals.',
        features: ['Drupal Migration', 'Enterprise Portals', 'Multi-Language Sites', 'Security Hardening', 'Performance'],
      },
      {
        title: 'Joomla Development',
        description: 'Dynamic Joomla sites with custom templates, components, modules and extensions.',
        features: ['Joomla Components', 'Module Development', 'Joomla Migration', 'Joomla SEO', 'Maintenance'],
      },
    ],
  },
  {
    id: 'iot',
    title: 'IoT Development',
    icon: 'cpu',
    intro: 'Connect devices, sensors and machines to intelligent cloud backends and mobile apps.',
    services: [
      {
        title: 'Industrial IoT Solutions',
        description: 'IIoT systems for equipment monitoring, predictive maintenance and production tracking.',
        features: ['Predictive Maintenance', 'Production Tracking', 'Energy Management', 'MQTT & Protocols', 'Real-Time Dashboards'],
      },
      {
        title: 'Home Automation Systems',
        description: 'Unified mobile control for lights, thermostats, cameras, locks and energy systems.',
        features: ['Thermostat Integration', 'Security Camera Apps', 'Door Lock Automation', 'Energy Monitoring', 'Voice Assistants'],
      },
      {
        title: 'BLE Development',
        description: 'Energy-efficient Bluetooth Low Energy apps for device communication and asset tracking.',
        features: ['Asset Tracking', 'Proximity Marketing', 'Health Device Pairing', 'BLE GATT Protocol', 'Indoor Navigation'],
      },
    ],
  },
  {
    id: 'blockchain',
    title: 'Blockchain Development',
    icon: 'link',
    intro: 'Blockchain that solves real business problems — with an honest assessment of whether it fits your use case.',
    services: [
      {
        title: 'Decentralized Blockchain Solutions',
        description: 'DApps, tokenization, supply chain provenance and marketplaces on Ethereum, Polygon and Solana.',
        features: ['Tokenization Platforms', 'Supply Chain Blockchain', 'Identity Management', 'Ethereum', 'Polygon'],
      },
      {
        title: 'Hyperledger Development',
        description: 'Enterprise permissioned networks on Hyperledger Fabric for secure B2B collaboration.',
        features: ['Chaincode Development', 'Channel Management', 'Private Data Collections', 'Enterprise Blockchain', 'B2B Networks'],
      },
      {
        title: 'Blockchain Consulting',
        description: 'Feasibility, platform selection, architecture, token economics and go-to-market strategy.',
        features: ['Platform Selection', 'Token Economics', 'Technical Architecture', 'Regulatory Guidance', 'Proof of Concept'],
      },
    ],
  },
  {
    id: 'ai',
    title: 'AI Services',
    icon: 'brain',
    intro:
      'AI engineering is our core focus — products that automate operations, predict outcomes and turn data into decisions.',
    services: [
      {
        title: 'Cognitive Process Automation',
        description: 'AI that learns and adapts to complex processes — reducing manual effort and errors.',
        features: ['Document Processing AI', 'Workflow Automation', 'Process Mining', 'AI Decision Routing', 'Operational AI'],
      },
      {
        title: 'Predictive Intelligence Systems',
        description: 'ML models that forecast demand, churn, risk and equipment failure before they happen.',
        features: ['Churn Prediction', 'Risk Analysis Models', 'Anomaly Detection', 'Time Series Forecasting', 'Recommendation Engines'],
      },
      {
        title: 'Generative AI Engineering',
        description: 'Custom LLM applications, OpenAI/Claude integration, RAG systems and fine-tuned models.',
        features: ['ChatGPT API Integration', 'Claude API Integration', 'RAG Implementation', 'AI Content Generation', 'Model Fine-Tuning'],
      },
      {
        title: 'Decision Intelligence Frameworks',
        description: 'ML, simulation and scenario modeling unified into real-time decision support systems.',
        features: ['Simulation Models', 'Scenario Planning AI', 'Strategic Analytics', 'AI Dashboards', 'KPI Intelligence'],
      },
      {
        title: 'Conversational AI Interfaces',
        description: 'Chatbots, voice assistants and virtual agents across web, mobile and WhatsApp.',
        features: ['WhatsApp AI Bots', 'Voice Assistants', 'NLP & Intent Recognition', 'Multi-Turn Conversations', 'Chatbot Analytics'],
      },
      {
        title: 'AI-Powered Data Engineering',
        description: 'Pipelines that ingest, cleanse and optimize data for AI training and real-time analytics.',
        features: ['ETL Automation', 'Data Lake Architecture', 'Real-Time Streaming', 'Data Quality Management', 'Feature Engineering'],
      },
      {
        title: 'Edge AI Solutions',
        description: 'On-device AI for IoT, manufacturing, retail and healthcare with zero cloud round-trip latency.',
        features: ['Edge AI for IoT', 'Computer Vision Edge', 'TinyML Development', 'Real-Time Inference', 'Edge Hardware Integration'],
      },
    ],
  },
  {
    id: 'zoho',
    title: 'Zoho',
    icon: 'cloud',
    intro:
      'Zoho implementation, customization and integration — CRM, books, people, desk and creator connected into one workflow.',
    services: [
      {
        title: 'Zoho CRM Implementation',
        description: 'Zoho CRM setup, customization and data migration built around how your sales team actually works.',
        features: ['Lead & Deal Pipelines', 'Workflow Automation', 'Territory Management', 'CRM Data Migration', 'Zoho Analytics'],
      },
      {
        title: 'Zoho Books & Accounting',
        description: 'Automated invoicing, reconciliation and reporting with Zoho Books integrated to your payments and bank.',
        features: ['Invoice Automation', 'Bank Reconciliation', 'Multi-Currency', 'Tax & GST Reporting', 'Payment Gateway Sync'],
      },
      {
        title: 'Zoho Creator Apps',
        description: 'Low-code business apps built on Zoho Creator for custom workflows, data capture and mobile field teams.',
        features: ['Custom Modules', 'Workflow Builders', 'Mobile-Ready Apps', 'Deluge Scripting', 'Database Integration'],
      },
      {
        title: 'Zoho Integration & API',
        description: 'Connect Zoho with ERP, e-commerce, marketing and support tools using Zoho Flow, APIs and webhooks.',
        features: ['Zoho Flow', 'REST API Integration', 'Webhooks', 'ERP / Shopify Sync', 'Scheduled Data Sync'],
      },
      {
        title: 'Zoho Desk & Support',
        description: 'A support desk that routes tickets, tracks SLAs and gives your team a complete customer history.',
        features: ['Ticket Automation', 'SLA Management', 'Multi-Channel Inbox', 'Knowledge Base', 'CSAT Reporting'],
      },
      {
        title: 'Zoho One Rollout',
        description: 'Organization-wide Zoho One rollout covering app selection, security, onboarding and team training.',
        features: ['App Selection', 'User Onboarding', 'Security & Roles', 'Team Training', 'Ongoing Support'],
      },
    ],
  },
  {
    id: 'odoo',
    title: 'Odoo',
    icon: 'database',
    intro:
      'Odoo implementation and customization for ERP, CRM, sales, inventory, accounting and manufacturing — tuned to your processes.',
    services: [
      {
        title: 'Odoo ERP Implementation',
        description: 'End-to-end Odoo rollout from module planning and configuration to data migration and go-live support.',
        features: ['Module Selection', 'Company Setup', 'Data Migration', 'Chart of Accounts', 'Go-Live Support'],
      },
      {
        title: 'Odoo Customization',
        description: 'Custom modules, views, reports and automations that make Odoo fit your business instead of the reverse.',
        features: ['Custom Modules', 'Views & Reports', 'Workflow Automation', 'Odoo Studio', 'Access Control'],
      },
      {
        title: 'Odoo CRM & Sales',
        description: 'Sales pipelines, quotations and order management configured for faster follow-up and clearer forecasting.',
        features: ['Lead Management', 'Quotations & Orders', 'Sales Pipelines', 'Subscription Billing', 'Sales Analytics'],
      },
      {
        title: 'Odoo Inventory & Manufacturing',
        description: 'Stock, warehouse and production workflows with BOMs, work orders and real-time traceability.',
        features: ['Stock & Warehouses', 'BOM & Work Orders', 'MRP Planning', 'Barcode Scanning', 'Batch & Serial Tracking'],
      },
      {
        title: 'Odoo Accounting & Finance',
        description: 'Invoicing, bank reconciliation, multi-currency and statutory reporting configured in Odoo Accounting.',
        features: ['Invoicing', 'Bank Reconciliation', 'Multi-Currency', 'Tax Reports', 'Fiscal Years'],
      },
      {
        title: 'Odoo Migration & Integration',
        description: 'Version upgrades, legacy data imports and integrations with payment, e-commerce and third-party systems.',
        features: ['Version Upgrades', 'Legacy Data Import', 'Payment Gateway', 'E-Commerce Sync', 'Third-Party APIs'],
      },
    ],
  },
  {
    id: 'ghl',
    title: 'GoHighLevel',
    icon: 'zap',
    intro:
      'GoHighLevel setup, funnels and automation for agencies and growth teams — CRM, pipelines, campaigns and reporting in one place.',
    services: [
      {
        title: 'GHL Account Setup & Onboarding',
        description: 'Agency and sub-account configuration, domains, email, pipelines and permissions — ready for your team.',
        features: ['Agency / Sub-Account Setup', 'Domain & Email Config', 'Pipeline Configuration', 'Team Permissions', 'Onboarding Training'],
      },
      {
        title: 'GHL Funnel & Website Builder',
        description: 'High-converting funnels, landing pages and booking pages designed for speed and mobile-first UX.',
        features: ['Sales Funnels', 'Landing Pages', 'Survey & Form Pages', 'Calendar Booking Pages', 'Mobile Optimization'],
      },
      {
        title: 'GHL Automation & Workflows',
        description: 'Lead nurture, SMS and email sequences, triggers and pipeline automations that follow up on autopilot.',
        features: ['Lead Nurture Campaigns', 'SMS & Email Sequences', 'Trigger Workflows', 'Pipeline Automation', 'No-Show Follow-Ups'],
      },
      {
        title: 'GHL CRM & Pipelines',
        description: 'Custom pipelines, lead scoring and opportunity stages that mirror your real sales process.',
        features: ['Custom Pipelines', 'Lead Scoring', 'Opportunity Stages', 'Task Automation', 'Contact Management'],
      },
      {
        title: 'GHL Campaigns & Integrations',
        description: 'Multi-channel campaigns and integrations with ads, payments, webhooks and external APIs.',
        features: ['SMS & Email Campaigns', 'Facebook / Google Lead Ads', 'Stripe & Payment Links', 'Webhook Integrations', 'Third-Party API Sync'],
      },
      {
        title: 'GHL Reporting & White-Label',
        description: 'Custom dashboards, client-ready reports, call tracking, reputation management and white-label branding.',
        features: ['Custom Dashboards', 'Client Reporting', 'Call Tracking', 'Reputation Management', 'White-Label Branding'],
      },
    ],
  },
]

export const totalCategories = serviceCategories.length
export const totalServices = serviceCategories.reduce((sum, category) => sum + category.services.length, 0)
