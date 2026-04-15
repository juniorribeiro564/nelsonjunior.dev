export type Locale = 'en' | 'pt';

export interface Translations {
  nav: {
    home: string;
    experience: string;
    stack: string;
    contact: string;
    connect: string;
    systems: string;
  };
  hero: {
    tagline: string;
    name: string;
    title: string;
    description: string;
    yearsLabel: string;
    revenueLabel: string;
  };
  capabilities: {
    title: string;
    items: Array<{
      icon: string;
      title: string;
      description: string;
    }>;
  };
  milestones: {
    title: string;
    card1: {
      period: string;
      title: string;
      description: string;
    };
    card2: {
      title: string;
      description: string;
    };
    card3: {
      title: string;
      description: string;
    };
  };
  experience: {
    title: string;
    subtitle: string;
    jobs: Array<{
      company: string;
      role: string;
      period: string;
      description: string;
      tags: string[];
    }>;
  };
  techStack: {
    title: string;
    tabs: string[];
    items: string[];
    bento: {
      main: {
        title: string;
        description: string;
        tags: string[];
      };
      cards: Array<{
        label: string;
        title: string;
      }>;
    };
  };
  featured: {
    title: string;
    projectLabel: string;
    projectTitle: string;
    projectDescription: string;
  };
  about: {
    title: string;
    description: string;
    badge: string;
  };
  contact: {
    title: string;
    ctaDesktop: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
  };
  footer: {
    brand: string;
    copyright: string;
    links: string[];
  };
}

export const translations: Record<Locale, Translations> = {
  en: {
    nav: {
      home: 'Home',
      experience: 'Experience',
      stack: 'Stack',
      contact: 'Contact',
      connect: 'Connect',
      systems: 'Systems',
    },
    hero: {
      tagline: 'International Financial Architect • Global Scale Systems',
      name: 'Nelson Junior Ribeiro.',
      title: 'International Financial Architect | Global Scale Systems',
      description:
        'Architecting technical precision for global markets. 8+ years of expertise delivering high-concurrency financial infrastructures and cross-border digital products.',
      yearsLabel: 'Years Global Exp.',
      revenueLabel: 'Global Revenue Impact',
    },
    capabilities: {
      title: 'Strategic Capabilities',
      items: [
        {
          icon: 'public',
          title: 'International Product Delivery',
          description:
            'Leading cross-functional architectural transitions for global banking entities. Expertise in localized compliance and international performance standards.',
        },
        {
          icon: 'account_balance',
          title: 'Enterprise Financial Scale',
          description:
            'Engineering robust frontend architectures for high-concurrency fintech environments, leveraging Supabase and distributed webhook orchestrations.',
        },
        {
          icon: 'hub',
          title: 'Modern AI Orchestration',
          description:
            'Implementing AI Agent workflows and Model Context Protocol (MCP) to automate complex architectural migrations across distributed global teams.',
        },
      ],
    },
    milestones: {
      title: 'Global Milestones',
      card1: {
        period: '2021 — PRESENT',
        title: 'Lead Architect for Global Ledger UI',
        description:
          'Orchestrating mission-critical dashboard systems and AI-integrated interfaces for cross-border institutional capital and global markets.',
      },
      card2: {
        title: 'Systems Engineering',
        description:
          'Developing enterprise-grade frontend frameworks for global banking APIs.',
      },
      card3: {
        title: 'Product Strategy',
        description:
          'Defining the UX for next-generation AI agent protocols and high-frequency data viz.',
      },
    },
    experience: {
      title: 'Professional History',
      subtitle:
        'A career trajectory defined by technical leadership within major global financial institutions and large-scale enterprise systems.',
      jobs: [
        {
          company: 'Santander Global (F1RST)',
          role: 'Senior Frontend Architect',
          period: 'Global Ops | Present',
          description:
            'Orchestrating large-scale architectural transitions for global banking operations. Leading the migration to Angular 19 across international divisions, integrating AI-augmented workflows to optimize multi-region delivery.',
          tags: ['Angular 19', 'Global Architecture', 'Enterprise Webhooks'],
        },
        {
          company: 'Banco Safra',
          role: 'Tech Specialist | Digital Wealth',
          period: '',
          description:
            'Engineered the architectural core for high-growth digital platforms. Implemented strategic performance optimizations that catalyzed a 23% profit growth in digital wealth management segments through superior technical CX.',
          tags: ['Scale Optimization', 'Fintech Core', 'Supabase'],
        },
        {
          company: 'Resource IT',
          role: 'Enterprise Software Engineer',
          period: '',
          description:
            'Delivered high-availability solutions for multinational enterprise clients, emphasizing architectural integrity, SOLID principles, and cross-border integration patterns.',
          tags: ['Enterprise Solutions', 'SOLID', 'Multi-Tenant Architecture'],
        },
      ],
    },
    techStack: {
      title: 'Global Technical Ecosystem',
      tabs: ['Architectural Frontend', 'Scalable Design', 'Global Ops'],
      items: [
        'React / Next.js / Core Web Vitals',
        'Design Systems / Tailwind / Framer Motion',
        'WebSockets / High-Freq Visualization',
        'Edge Computing / Internationalization',
      ],
      bento: {
        main: {
          title: 'AI-Driven Architecture',
          description:
            'Pioneering the integration of Model Context Protocol (MCP) and AI Agents within large-scale financial repositories to accelerate modernization and ensure architectural compliance.',
          tags: ['AI Agents', 'MCP Implementation', 'Context Engineering'],
        },
        cards: [
          { label: 'Database & BaaS', title: 'Supabase' },
          { label: 'Event Driven', title: 'Webhooks' },
          { label: 'Global Framework', title: 'Angular 19' },
          { label: 'UI Standards', title: 'React' },
        ],
      },
    },
    featured: {
      title: 'Featured Global Architecture',
      projectLabel: 'Scalable Global Interface',
      projectTitle: 'OmniLedger Dashboard',
      projectDescription:
        'Unified control plane for multi-currency settlement monitoring at global scale.',
    },
    about: {
      title: 'Engineering for Global Systems',
      description:
        'Technical lead with over 8 years of specialized experience in high-performance financial systems. Currently defining the next generation of frontend architecture through AI-integrated delivery models.\n\nMy methodology bridges the gap between complex fintech requirements and seamless global scale. By leveraging Supabase and specialized AI protocols, I deliver end-to-end technical solutions that thrive under the pressure of international financial markets.',
      badge: 'ARCHITECT LEVEL',
    },
    contact: {
      title: 'Initiate Global Collaboration',
      ctaDesktop: "Let's scale the future of fintech.",
      nameLabel: 'Identity',
      namePlaceholder: 'Full Name / Organization',
      emailLabel: 'Digital Vector',
      emailPlaceholder: 'Professional Email',
      messageLabel: 'Project Brief',
      messagePlaceholder: 'Scope of collaboration',
      submit: 'Submit Protocol',
    },
    footer: {
      brand: 'Architectural Ledger',
      copyright: '© 2024 Architectural Ledger. Precision in Engineering.',
      links: ['LinkedIn', 'GitHub', 'Source Code'],
    },
  },
  pt: {
    nav: {
      home: 'Início',
      experience: 'Experiência',
      stack: 'Stack',
      contact: 'Contato',
      connect: 'Conectar',
      systems: 'Sistemas',
    },
    hero: {
      tagline: 'Arquiteto Financeiro Internacional • Sistemas de Escala Global',
      name: 'Nelson Junior Ribeiro.',
      title: 'Arquiteto Financeiro Internacional | Sistemas de Escala Global',
      description:
        'Arquitetando precisão técnica para mercados globais. 8+ anos de experiência entregando infraestruturas financeiras de alta concorrência e produtos digitais transfronteiriços.',
      yearsLabel: 'Anos de Exp. Global',
      revenueLabel: 'Impacto na Receita Global',
    },
    capabilities: {
      title: 'Capacidades Estratégicas',
      items: [
        {
          icon: 'public',
          title: 'Entrega Internacional de Produto',
          description:
            'Liderando transições arquiteturais multifuncionais para entidades bancárias globais. Expertise em conformidade localizada e padrões de desempenho internacional.',
        },
        {
          icon: 'account_balance',
          title: 'Escala Financeira Empresarial',
          description:
            'Engenharia de arquiteturas frontend robustas para ambientes fintech de alta concorrência, utilizando Supabase e orquestrações de webhooks distribuídos.',
        },
        {
          icon: 'hub',
          title: 'Orquestração Moderna de IA',
          description:
            'Implementando workflows de AI Agents e Model Context Protocol (MCP) para automatizar migrações arquiteturais complexas em equipes globais distribuídas.',
        },
      ],
    },
    milestones: {
      title: 'Marcos Globais',
      card1: {
        period: '2021 — PRESENTE',
        title: 'Arquiteto Líder de UI do Ledger Global',
        description:
          'Orquestrando sistemas de dashboard de missão crítica e interfaces integradas com IA para capital institucional transfronteiriço e mercados globais.',
      },
      card2: {
        title: 'Engenharia de Sistemas',
        description:
          'Desenvolvendo frameworks frontend de nível empresarial para APIs bancárias globais.',
      },
      card3: {
        title: 'Estratégia de Produto',
        description:
          'Definindo a UX para protocolos de agentes de IA de próxima geração e visualização de dados de alta frequência.',
      },
    },
    experience: {
      title: 'Histórico Profissional',
      subtitle:
        'Uma trajetória de carreira definida por liderança técnica em grandes instituições financeiras globais e sistemas empresariais de grande escala.',
      jobs: [
        {
          company: 'Santander Global (F1RST)',
          role: 'Arquiteto Frontend Sênior',
          period: 'Ops Global | Presente',
          description:
            'Orquestrando transições arquiteturais de grande escala para operações bancárias globais. Liderando a migração para Angular 19 em divisões internacionais, integrando workflows aumentados por IA para otimizar a entrega multi-região.',
          tags: ['Angular 19', 'Arquitetura Global', 'Webhooks Empresariais'],
        },
        {
          company: 'Banco Safra',
          role: 'Especialista Técnico | Wealth Digital',
          period: '',
          description:
            'Engenheirou o núcleo arquitetural para plataformas digitais de alto crescimento. Implementou otimizações estratégicas de performance que catalisaram um crescimento de 23% no lucro em segmentos de gestão de patrimônio digital através de CX técnico superior.',
          tags: ['Otimização de Escala', 'Core Fintech', 'Supabase'],
        },
        {
          company: 'Resource IT',
          role: 'Engenheiro de Software Empresarial',
          period: '',
          description:
            'Entregou soluções de alta disponibilidade para clientes empresariais multinacionais, enfatizando integridade arquitetural, princípios SOLID e padrões de integração transfronteiriços.',
          tags: ['Soluções Empresariais', 'SOLID', 'Arquitetura Multi-Tenant'],
        },
      ],
    },
    techStack: {
      title: 'Ecossistema Técnico Global',
      tabs: ['Frontend Arquitetural', 'Design Escalável', 'Ops Global'],
      items: [
        'React / Next.js / Core Web Vitals',
        'Design Systems / Tailwind / Framer Motion',
        'WebSockets / Visualização de Alta Frequência',
        'Edge Computing / Internacionalização',
      ],
      bento: {
        main: {
          title: 'Arquitetura Orientada por IA',
          description:
            'Pioneirismo na integração do Model Context Protocol (MCP) e AI Agents em repositórios financeiros de grande escala para acelerar a modernização e garantir conformidade arquitetural.',
          tags: ['AI Agents', 'Implementação MCP', 'Engenharia de Contexto'],
        },
        cards: [
          { label: 'Banco de Dados & BaaS', title: 'Supabase' },
          { label: 'Orientado a Eventos', title: 'Webhooks' },
          { label: 'Framework Global', title: 'Angular 19' },
          { label: 'Padrões de UI', title: 'React' },
        ],
      },
    },
    featured: {
      title: 'Arquitetura Global em Destaque',
      projectLabel: 'Interface Global Escalável',
      projectTitle: 'OmniLedger Dashboard',
      projectDescription:
        'Plano de controle unificado para monitoramento de liquidação multi-moeda em escala global.',
    },
    about: {
      title: 'Engenharia para Sistemas Globais',
      description:
        'Líder técnico com mais de 8 anos de experiência especializada em sistemas financeiros de alto desempenho. Atualmente definindo a próxima geração de arquitetura frontend através de modelos de entrega integrados com IA.\n\nMinha metodologia faz a ponte entre requisitos complexos de fintech e escala global perfeita. Ao utilizar Supabase e protocolos especializados de IA, entrego soluções técnicas de ponta a ponta que prosperam sob a pressão dos mercados financeiros internacionais.',
      badge: 'NÍVEL ARQUITETO',
    },
    contact: {
      title: 'Iniciar Colaboração Global',
      ctaDesktop: 'Vamos escalar o futuro da fintech.',
      nameLabel: 'Identificação',
      namePlaceholder: 'Nome Completo / Organização',
      emailLabel: 'Vetor Digital',
      emailPlaceholder: 'Email Profissional',
      messageLabel: 'Briefing do Projeto',
      messagePlaceholder: 'Escopo da colaboração',
      submit: 'Enviar Protocolo',
    },
    footer: {
      brand: 'Architectural Ledger',
      copyright: '© 2024 Architectural Ledger. Precisão em Engenharia.',
      links: ['LinkedIn', 'GitHub', 'Código Fonte'],
    },
  },
};
