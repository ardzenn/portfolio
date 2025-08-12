const siteData = {
  brand: {
    name: "Ardon Garcia",
    role: "Web Developer & IT Solutions",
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
    title: "CUSTOM & ONE-OFF WEBSITES FOR ANY NEED",
    blurb:
      "From full business sites to one-time projects—I build mobile-first, fast, and SEO-ready websites. Whether you need a personal portfolio, a wedding RSVP page, an event landing page, or a complete company website, I deliver clean, secure, and easy-to-maintain results.",
    bullets: [
      { title: "Portfolio & Personal Sites", text: "Showcase your work beautifully." },
      { title: "Event & RSVP Websites", text: "Elegant pages for weddings, launches, reunions." },
      { title: "Business Websites", text: "Full builds with optional ongoing care plans." },
      { title: "Fast & Secure", text: "Static-first approach, minimal attack surface." },
      { title: "Custom Design", text: "No templates; every detail tailored to you." },
      { title: "SEO-Smart", text: "Semantic HTML, schema, and Core Web Vitals focus." }
    ],
    button: "Schedule a Call",
    photo: "images/ardon.jpg",
    badges: ["Portfolio Sites", "Wedding / RSVP", "Event Landing Pages"]
  },

  services: {
    overline: "WHAT I DO",
    title: "NEVER WORRY ABOUT YOUR WEBSITE AGAIN",
    intro: "Mobile-first builds, handcrafted code, and ongoing support to keep your site fast, findable, and fresh.",
    items: [
      { title: "Mobile-First Design", text: "Design small-first; scale up beautifully.", link: "#contact" },
      { title: "Fully Responsive", text: "Looks perfect on phones, tablets, desktops.", link: "#contact" },
      { title: "Optimized Page Speed", text: "Sub-second loads with smart budgets.", link: "#contact" },
      { title: "SEO Services", text: "On-page, technical SEO, and schema.", link: "#contact" },
      { title: "Google PPC Ads Setup", text: "Efficient campaigns with clean tracking.", link: "#contact" },
      { title: "One-Off Microsites (Portfolio/RSVP/Event)", text: "Fast delivery for single-purpose sites.", link: "#contact" }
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
        name: "eCommerce",
        features: [
          { label: "Custom Shopify/Headless Store", ok: true },
          { label: "App integrations & shipping", ok: true },
          { label: "Tutorial walkthrough", ok: true },
          { label: "CMS editable", ok: true },
          { label: "Unlimited Edits add-on: ₱3,000/mo", ok: "add" },
          { label: "24/7 Support add-on: ₱2,500/mo", ok: "add" }
        ],
        price: "120000",
        priceType: "starts",
        subtext: "Complex catalogs quoted separately",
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