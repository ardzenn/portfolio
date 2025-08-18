const siteData = {
  brand: {
    name: "Ardon Garcia",
    role: "Full-Stack Developer & IT Support Specialist",
    email: "ardongadgarcia@gmail.com",
    phone: "+63 991 4866 906",
    location: "Philippines",
    ctaPrimary: "Schedule a Call",
    ctaSecondary: "View Projects",
    tagline: "Remote-first • Serving clients worldwide",
    timezone: "UTC+8 (meets worldwide)"
  },

  offer: {
    overline: "WHAT I OFFER",
    title: "CUSTOM WEBSITES, ECOMMERCE & IT SOLUTIONS",
    blurb:
      "From custom websites to e-commerce stores and IT support—I build mobile-first, scalable solutions. Whether you need a Shopify store, WordPress site, Webflow design, or IT infrastructure support, I deliver clean, secure, and high-performing results.",
    bullets: [
      { title: "Custom Websites", text: "Portfolio sites, business websites, landing pages." },
      { title: "E-commerce Solutions", text: "Shopify stores, WooCommerce, custom shopping carts." },
      { title: "IT Support", text: "Technical support, infrastructure setup, and system maintenance." },
      { title: "CMS Development", text: "WordPress themes, Webflow designs, custom CMS." },
      { title: "Fast & Scalable", text: "Modern tech stack, optimized performance, cloud-ready." },
      { title: "SEO & Marketing", text: "Technical SEO, PPC setup, conversion optimization." }
    ],
    button: "Schedule a Call",
    photo: "images/ardon.jpg",
    badges: ["Custom Websites", "E-commerce", "IT Support", "CMS Development"]
  },

  services: {
    overline: "WHAT I DO",
    title: "COMPLETE WEB SOLUTIONS FOR MODERN BUSINESSES",
    intro: "From custom development to platform-specific solutions, I deliver scalable, high-performance web applications and websites.",
    items: [
      { title: "Custom Web Development", text: "React, Node.js, full-stack applications.", link: "#contact" },
      { title: "E-commerce Solutions", text: "Shopify, WooCommerce, Magento, custom shopping carts.", link: "#contact" },
      { title: "WordPress Development", text: "Custom themes, plugins, and site optimization.", link: "#contact" },
      { title: "Webflow Design", text: "Custom designs and CMS development.", link: "#contact" },
      { title: "IT Support & Infrastructure", text: "Technical support, system setup, and maintenance.", link: "#contact" },
      { title: "SaaS & Business Apps", text: "Custom business applications and automation tools.", link: "#contact" }
    ]
  },

  projects: {
    overline: "PROJECTS",
    title: "SELECTED WORK",
    items: [
      {
        title: "VME Portal",
        summary: "Pharma field-ops web app: orders, check-ins, dashboards, and admin tooling.",
        tech: ["Node.js", "Express", "EJS", "MongoDB", "Socket.IO", "Leaflet"],
        link: "#",
        image: "images/projects/vme-portal.jpg"
      },
      {
        title: "BizCore",
        summary: "Business dashboard/CRM with responsive UI and clean data views.",
        tech: ["React", "Tailwind", "Supabase", "Recharts"],
        link: "#",
        image: "images/projects/bizcore.jpg"
      }
    ]
  },

  plans: {
    overline: "PLANS & FEATURES",
    title: "Plans for Every Stage — Flexible, No Surprises",
    subtitle: "We tailor scope to your goals and budget. Pay only for what you need.",
    note: "No fixed prices — tailor-fit quotes",
    plans: [
      {
        name: "Starter Website",
        bestFor: "Best for portfolios, RSVPs, events",
        features: [
          "Up to 3 pages",
          "Mobile-first design",
          "Basic SEO setup",
          "Contact form",
          "Launch checklist",
          "1 round of revisions",
          "14-day bug-fix warranty"
        ],
        timeline: "~1–2 weeks",
        cta: "Request a Free Quote",
        ctaSecondary: "Get a Same-Day Estimate"
      },
      {
        name: "Business Website",
        bestFor: "Best for growing brands",
        features: [
          "Up to 5–8 pages",
          "Conversion-focused sections",
          "On-page SEO optimization",
          "Analytics setup",
          "CMS setup",
          "Performance optimization",
          "Unlimited revisions"
        ],
        timeline: "~2–4 weeks",
        cta: "Request a Free Quote",
        ctaSecondary: "Get a Same-Day Estimate"
      },
      {
        name: "Monthly Care",
        bestFor: "Ongoing updates & support",
        features: [
          "Content edits",
          "Uptime monitoring",
          "Backup & security",
          "Performance tuning",
          "Minor feature tweaks",
          "Priority support",
          "Monthly reports"
        ],
        timeline: "Month-to-month, cancel anytime",
        cta: "Start Care Plan Inquiry",
        ctaSecondary: "Learn More"
      },
      {
        name: "eCommerce & IT Support",
        bestFor: "Custom stores & technical support",
        features: [
          "Shopify/WooCommerce or custom",
          "Payment integration",
          "Catalog setup",
          "Performance & security",
          "Admin training",
          "IT infrastructure support",
          "Ongoing maintenance"
        ],
        timeline: "Scoped after discovery",
        cta: "Book a Free Discovery Call",
        ctaSecondary: "View Portfolio"
      }
    ],
    reassurance: [
      "Flexible scope & timeline",
      "Startup-friendly",
      "Transparent process",
      "No lock-in hosting",
      "Human support"
    ],
    process: [
      {
        step: "Discover",
        description: "We understand your goals, timeline, and budget to create the perfect plan."
      },
      {
        step: "Design",
        description: "Wireframes and visual direction that align with your brand and objectives."
      },
      {
        step: "Build",
        description: "Clean, fast code with mobile-first design and performance optimization."
      },
      {
        step: "Launch & Care",
        description: "Smooth launch with ongoing support and maintenance options."
      }
    ],
    faqs: [
      {
        question: "How much will this cost?",
        answer: "It depends on scope. We'll propose options that match your budget. You only pay for what you need."
      },
      {
        question: "What's the typical timeline?",
        answer: "Starter websites take 1-2 weeks, business sites 2-4 weeks. Complex projects are scoped individually."
      },
      {
        question: "Do I need to provide content?",
        answer: "Yes, we'll need your content (text, images, branding) to build your site. We can help with copywriting for an additional fee."
      },
      {
        question: "What about hosting and domains?",
        answer: "We can recommend and set up hosting, or you can use your own. Domain registration is separate and typically ₱500-800/year."
      },
      {
        question: "How many revisions are included?",
        answer: "Starter plans include 1 round of revisions. Business plans include unlimited revisions during the build phase."
      },
      {
        question: "Who owns the website after launch?",
        answer: "You own 100% of your website, code, and content. We provide full access and documentation."
      }
    ]
  },

  testimonials: [
    {
      quote: "Ardon delivered exactly what we needed—a fast, reliable portal that our field team actually enjoys using. The real-time features transformed our operations.",
      author: "Maria Santos",
      role: "Operations Manager",
      company: "Vintel Med Enterprises"
    },
    {
      quote: "Working with Ardon was seamless. He understood our complex requirements and delivered a business dashboard that exceeded our expectations.",
      author: "John Rivera",
      role: "CEO",
      company: "BizCore Solutions"
    },
    {
      quote: "Professional, responsive, and delivered on time. Our new website performs flawlessly and has significantly improved our online presence.",
      author: "Sarah Chen",
      role: "Marketing Director",
      company: "TechStart Philippines"
    }
  ],

  billboard: {
    title: "READY TO GET THE SITE YOU ALWAYS WANTED?",
    button: "Get Started Today"
  },

  about: {
    name: "Ardon Garcia",
    location: "NHA Residence 2, Barangay 175, Caloocan City",
    executiveSummary: "Versatile IT professional skilled in IT Management, System Configuration, and Custom Application Development. Proven track record of designing, deploying, and maintaining digital solutions that improve operational efficiency, client engagement, and data integrity. Adept at managing cross-functional teams, translating business requirements into technical solutions, and ensuring smooth adoption through end-user training. Passionate about creating innovative, secure, and high-performing IT systems that drive business growth.",
    skills: {
      technical: [
        "Python, Dreamflow, Node.js, EJS, SQL, XML, JSON, Microsoft Office, Google Workspace, Wordpress, Shopify",
        "CRM Management, POS Systems, Chatbot Configurations, ITSM, Compensation Software, N8N, Configuration Analyst",
        "Network Protocols, Troubleshooting, System Administration, Data Validation & Formatting",
        "JIRA, Google Sheets, Excel, Pancake (POS, ChatBot, CRM)",
        "End-user Support & Training, Documentation, Workflow Optimization"
      ]
    },
    projects: [
      {
        title: "VME Portal – Pharmaceutical Sales & Operations Platform",
        period: "2025",
        techStack: "Node.js, Express.js, EJS, MongoDB, Bootstrap, JavaScript, CSS",
        highlights: [
          "Developed a custom Node.js + EJS web application for pharmaceutical sales reps",
          "Implemented check-in system with selfie or signature capture",
          "Built order booking system with cart, invoice generation, and admin notifications",
          "Added daily reporting forms with automated data population and validation",
          "Developed historical logs for check-ins, orders, and daily reports",
          "Created an admin dashboard for managing hospitals, doctors, orders, and reports"
        ]
      },
      {
        title: "BizCore – Business Dashboard & CRM Platform",
        period: "2025",
        techStack: "React, Tailwind CSS, Supabase, Recharts, shadcn/ui",
        highlights: [
          "Designed a responsive business dashboard for sales tracking, collections, and inventory alerts",
          "Built interactive charts and analytics using Recharts",
          "Added role-based access controls and secure authentication",
          "Integrated real-time updates for sales and low-stock alerts",
          "Created modular CRUD management for products, clients, and transactions"
        ]
      }
    ],
    experience: [
      {
        title: "IT Support Specialist",
        company: "Vintel Med Enterprises",
        period: "May 2024 – August 2025",
        highlights: [
          "Designed and launched a custom application to streamline sales, inventory, and client engagement",
          "Monitor and maintain network protocols, troubleshoot system issues, and ensure system security and uptime",
          "Led system configuration, data integration, and process automation to boost efficiency",
          "Managed CRM, POS, chatbot systems, and compensation software",
          "Delivered end-user training and IT support, ensuring smooth system adoption"
        ]
      },
      {
        title: "Configuration Analyst",
        company: "Willis Towers Watson",
        period: "Mar 2023 – Apr 2024",
        highlights: [
          "Assess collection of data and documents for accuracy",
          "Advanced Proficiency in Microsoft Excel and Google Sheets",
          "Work well under pressure and meet ever challenging deadlines and stretching targets",
          "Oversee the production of all data reports and distribute them to the correct recipients",
          "Review, validate, format and upload configuration-related data provided by client",
          "Ability to work with complex data, including validation, manipulation and formatting using data management tools"
        ]
      },
      {
        title: "Technical Support Representative",
        company: "TechMahindra",
        period: "Jul 2022 – Dec 2022",
        highlights: [
          "Resolved technical issues with high efficiency, earning recognition as a top performer",
          "Committed to continuing improvement and providing excellent service to customers",
          "Diagnosing and resolving technical problems, including network connectivity issues, software bugs, and hardware malfunctions",
          "Identifying and diagnosing technical problems reported by customers",
          "Developing a deep understanding of the products or services offered by the company"
        ]
      }
    ],
    education: [
      "B.S. Computer Science — AMA Computer College (Nov 2022)",
      "TechVoc — Programmer — AMA Senior High (Apr 2018)"
    ],
    certifications: [
      "Cisco CCNA Routing & Switching (Introduction & Essentials) — 2019",
      "Java GUI Development — 2019",
      "Financial Management & Business Forecasting — 2021"
    ],
    contact: {
      email: "ardongadgarcia@gmail.com",
      phone: "+63 991 4866 906",
      links: [
        { name: "Portfolio", url: "https://ardongarcia.space" },
        { name: "LinkedIn", url: "https://www.linkedin.com/in/ardongarcia" }
      ]
    }
  }
};

export default siteData;