const siteData = {
  brand: {
    name: "Ardon Garcia",
    role: "Full-Stack Developer & SaaS Specialist",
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
    title: "CUSTOM WEBSITES, ECOMMERCE & SAAS SOLUTIONS",
    blurb:
      "From custom websites to full SaaS platforms—I build mobile-first, scalable solutions. Whether you need a Shopify store, WordPress site, Webflow design, or a complete SaaS application, I deliver clean, secure, and high-performing results.",
    bullets: [
      { title: "Custom Websites", text: "Portfolio sites, business websites, landing pages." },
      { title: "E-commerce Solutions", text: "Shopify stores, WooCommerce, custom shopping carts." },
      { title: "SaaS Applications", text: "Full-stack web applications and business platforms." },
      { title: "CMS Development", text: "WordPress themes, Webflow designs, custom CMS." },
      { title: "Fast & Scalable", text: "Modern tech stack, optimized performance, cloud-ready." },
      { title: "SEO & Marketing", text: "Technical SEO, PPC setup, conversion optimization." }
    ],
    button: "Schedule a Call",
    photo: "images/ardon.jpg",
    badges: ["Custom Websites", "E-commerce", "SaaS Platforms", "CMS Development"]
  },

  services: {
    overline: "WHAT I DO",
    title: "COMPLETE WEB SOLUTIONS FOR MODERN BUSINESSES",
    intro: "From custom development to platform-specific solutions, I deliver scalable, high-performance web applications and websites.",
    items: [
      { title: "Custom Web Development", text: "React, Node.js, full-stack applications.", link: "#contact" },
      { title: "Shopify Development", text: "Custom themes, apps, and store optimization.", link: "#contact" },
      { title: "WordPress Development", text: "Custom themes, plugins, and site optimization.", link: "#contact" },
      { title: "Webflow Design", text: "Custom designs and CMS development.", link: "#contact" },
      { title: "SaaS Platform Development", text: "Scalable web applications and business tools.", link: "#contact" },
      { title: "E-commerce Solutions", text: "WooCommerce, custom shopping carts, payment integration.", link: "#contact" }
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

  pricing: {
    overline: "OUR PRICING",
    title: "PRICING PACKAGES FOR EVERY BUDGET",
    note: "Transparent rates for small businesses worldwide. Prices exclude ad spend and domain fees.",
    currency: ["PHP", "USD"],
    exchangeRatePHPperUSD: 56,
    plans: [
      {
        name: "Starter Website",
        features: [
          { label: "Design & Development (up to 3 pages)", ok: true },
          { label: "Mobile-first, responsive design", ok: true },
          { label: "Basic SEO setup", ok: true },
          { label: "Contact form", ok: true },
          { label: "One round of revisions", ok: true },
          { label: "Extra pages ₱4,000 each", ok: "add" },
          { label: "No ongoing support", ok: false },
          { label: "No lifetime updates", ok: false }
        ],
        price: "25000",
        priceType: "one-time",
        subtext: "1500",
        cta: "Get Started"
      },
      {
        name: "Lump Sum",
        features: [
          { label: "Design & Development (up to 5 pages)", ok: true },
          { label: "Hosting guidance", ok: true },
          { label: "Each page after 5: ₱5,000", ok: true },
          { label: "Unlimited Edits add-on: ₱3,000/mo", ok: "add" },
          { label: "Add a Blog: ₱12,000", ok: "add" },
          { label: "24/7 Support", ok: false },
          { label: "Lifetime Updates", ok: false }
        ],
        price: "60000",
        priceType: "one-time",
        subtext: "1500",
        cta: "Get Started"
      },
      {
        name: "Monthly Care",
        featured: true,
        features: [
          { label: "Custom Design & Build", ok: true },
          { label: "Includes hosting setup", ok: true },
          { label: "Up to 5 pages (₱2,000/page after 5)", ok: true },
          { label: "Unlimited Edits", ok: true },
          { label: "24/7 Support", ok: true },
          { label: "Lifetime Best-Practice Updates", ok: true }
        ],
        price: "5500",
        priceType: "month",
        subtext: "₱0 down • 12-month minimum",
        cta: "Get Started"
      },
      {
        name: "eCommerce & SaaS",
        features: [
          { label: "Custom Shopify/WooCommerce Store", ok: true },
          { label: "SaaS Platform Development", ok: true },
          { label: "Payment integration & security", ok: true },
          { label: "User authentication & roles", ok: true },
          { label: "API development & integration", ok: true },
          { label: "Ongoing maintenance add-on: ₱5,000/mo", ok: "add" }
        ],
        price: "150000",
        priceType: "starts",
        subtext: "Complex platforms quoted separately",
        cta: "Get Started"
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
  }
};

export default siteData;