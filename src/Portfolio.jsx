import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";
import siteData from "./siteData.js";

const PROFILE = {
  email: "ardongadgarcia@gmail.com",
  resume: "/Resume_Ardon_Garcia.pdf",
  github: "https://github.com/ardzenn",
  linkedin: "https://www.linkedin.com/in/ardongarcia",
  mark: "AG",
  strap: "Ardon Garcia",
};

const SECTIONS = [
  { id: "hero", title: "Welcome", type: "hero" },
  { id: "offer", title: "What I Offer", type: "offer" },
  { id: "services", title: "Services", type: "services" },
  { id: "projects", title: "Projects", type: "projects" },
  { id: "testimonials", title: "Testimonials", type: "testimonials" },
  { id: "pricing", title: "Pricing", type: "pricing" },
  { id: "billboard", title: "Get Started", type: "billboard" },
  { id: "contact", title: "Contact", type: "contact" }
];

const CASES = [
  { id: "vme", title: "VME Portal", brand: "Vintel Med",
    tags: ["Node.js","Express","MongoDB","Socket.IO","EJS","Chart.js"],
    blurb: "Field operations portal with order booking, invoicing, collections, and performance reports. Real-time chat, notifications, and analytics dashboard. Role-based access with admin tools. Contact for full demo.",
    media: ["/screens/vme-1.jpg","/screens/vme-2.jpg","/screens/vme-3.jpg","/screens/bookordefr.png","/screens/checkin.png","/screens/clientmasterlist.png","/screens/companyfeed.png","/screens/inventorymanagement.png","/screens/ordermanagement.png","/screens/productgallery.png"] },
  { id: "bizcore", title: "BizCore", brand: "SME Ops",
    tags: ["React","TypeScript","Express","PostgreSQL","Drizzle ORM","Tailwind CSS"],
    blurb: "Modern POS system and business dashboard with real-time analytics, product management, and multi-business support. Built with React, TypeScript, and PostgreSQL.",
    media: ["/screens/bizcore-1.png","/screens/bizcore-2.png"] },
  { id: "avgmarket", title: "AVGmarket", brand: "Community Marketplace",
    tags: ["React","Node.js","Express","Prisma","PostgreSQL","Socket.IO","JWT"],
    blurb: "Full-stack marketplace platform with user authentication, real-time chat, listing management, and secure transactions. Features include user verification, favorites system, admin panel, and responsive design.",
    media: ["/screens/avg-market.png","/screens/avg-market-2.png","/screens/avg-market-mobile.png"] },
  { id: "avgrestaurant", title: "AVG Restaurant", brand: "Fine Dining",
    tags: ["React","Tailwind CSS","Framer Motion","Radix UI","React Router"],
    blurb: "Modern restaurant website with elegant design, online reservations, menu showcase, and contact forms. Features smooth animations, responsive layout, and SEO optimization for authentic Filipino dining experience.",
    media: ["/screens/avg-restaurant.png","/screens/avg-restaurant-mobile.png","/screens/avg-restaurant-mobile-2.png"] },
  { id: "ai", title: "AI Automations", brand: "Ops/Marketing",
    tags: ["n8n","Node.js","Google Sheets API"],
    blurb: "Automated multi-platform social media analytics—pulls Facebook, Twitter, and LinkedIn data weekly, formats it, and delivers a unified report via Google Sheets and email.",
    media: ["/screens/n8n.png"] },
  { id: "shopify", title: "E-commerce Solutions", brand: "Shopify/WooCommerce",
    tags: ["Shopify","WooCommerce","PHP","JavaScript","CSS","Payment APIs"],
    blurb: "Custom e-commerce solutions including Shopify theme development, WooCommerce customization, payment gateway integration, and shopping cart optimization. Order management, inventory tracking, and customer management systems.",
    media: ["/screens/Shopify_logo_2018.svg.png"] },
  { id: "wordpress", title: "WordPress Development", brand: "CMS Solutions",
    tags: ["WordPress","PHP","MySQL","JavaScript","CSS","Plugin Development"],
    blurb: "Custom WordPress themes, plugin development, site optimization, and CMS solutions for businesses and content creators. Content management, user administration, and database optimization.",
    media: ["/screens/WordPress-logotype-alternative.png"] },
];

export default function Portfolio(){
  const railRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [aboutModal, setAboutModal] = useState(false);


  // SEO: Update meta description based on active slide
  useEffect(() => {
    const currentCase = CASES[activeIndex];
    if (currentCase) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.content = `${currentCase.title} — ${currentCase.blurb}`;
      }
    }
  }, [activeIndex]);

  // Lightbox state
  const [lightbox, setLightbox] = useState({ open: false, src: "", group: "", index: 0 });
  const openLightbox = useCallback((caseId, startIndex = 0) => {
    const cidx = CASES.findIndex(c => c.id === caseId);
    if (cidx < 0) return;
    const media = CASES[cidx].media;
    const idx = Math.max(0, Math.min(startIndex, media.length - 1));
    setLightbox({ open: true, src: media[idx], group: caseId, index: idx });
    document.body.style.overflow = "hidden";
  }, []);
  const closeLightbox = useCallback(() => { setLightbox(l => ({ ...l, open: false })); document.body.style.overflow = ""; }, []);
  const stepLightbox = useCallback((dir) => {
    setLightbox(l => {
      const c = CASES.find(x => x.id === l.group);
      if (!c) return l;
      const next = (l.index + dir + c.media.length) % c.media.length;
      return { open: true, src: c.media[next], group: l.group, index: next };
    });
  }, []);
  useEffect(() => {
    if (!lightbox.open) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") stepLightbox(+1);
      if (e.key === "ArrowLeft") stepLightbox(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox.open]);

  useEffect(()=>{
    const el = railRef.current; if(!el) return;
    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let startScrollX = 0;
    let startScrollY = 0;
    let hasMoved = false;
    let scrollTimeout = null;
    
    // Check if we're on mobile (vertical scroll)
    const isMobile = window.innerWidth <= 768;
    
    const onPointerDown=e=>{ 
      // Don't start dragging if clicking on interactive elements
      if(e.target.closest("button") || 
         e.target.closest(".slide-media") || 
         e.target.closest(".project-media") ||
         e.target.closest(".project-overlay") ||
         e.target.closest(".service-card") ||
         e.target.closest(".testimonial-card") ||
         e.target.closest(".pricing-card") ||
         e.target.closest(".btn-primary") ||
         e.target.closest(".btn-secondary") ||
         e.target.closest(".currency-btn") ||
         e.target.closest(".plan-collapsible") ||
         e.target.closest("input") ||
         e.target.closest("textarea") ||
         e.target.closest("a")) return; 
      
      isDragging=true; 
      hasMoved=false;
      startX=e.clientX; 
      startY=e.clientY;
      startScrollX=el.scrollLeft; 
      startScrollY=el.scrollTop;
      el.style.cursor="grabbing"; 
      el.setPointerCapture(e.pointerId); 
    };
    const onPointerMove=e=>{ 
      if(!isDragging) return; 
      
      if (isMobile) {
        // Vertical scrolling on mobile
        const dy = e.clientY - startY;
        if(Math.abs(dy) > 5) hasMoved = true;
        el.scrollTop = startScrollY - dy;
      } else {
        // Horizontal scrolling on desktop
        const dx = e.clientX - startX;
        if(Math.abs(dx) > 5) hasMoved = true;
        el.scrollLeft = startScrollX - dx;
      }
    };
    const onPointerUp=()=>{ 
      isDragging=false; 
      el.style.cursor=""; 
    };
    
    // Add scroll event listener to handle fast scrolling
    const onScroll = (e) => {
      // Clear any existing timeout
      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }
      
      // Add a class to indicate scrolling
      el.classList.add('is-scrolling');
      document.body.classList.add('is-scrolling');
      
      // Ensure all slides are visible during scroll
      const slides = el.querySelectorAll('.tl-slide');
      slides.forEach(slide => {
        if (!slide.classList.contains('has-entered')) {
          slide.classList.add('has-entered');
        }
      });
      
      // Remove the class after scrolling stops
      scrollTimeout = setTimeout(() => {
        el.classList.remove('is-scrolling');
        document.body.classList.remove('is-scrolling');
      }, 200); // Increased timeout for better stability
    };
    
    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", onPointerUp);
    el.addEventListener("scroll", onScroll, { passive: true });
    
    return ()=>{ 
      el.removeEventListener("pointerdown", onPointerDown); 
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", onPointerUp);
      el.removeEventListener("scroll", onScroll);
      if (scrollTimeout) {
        clearTimeout(scrollTimeout);
      }
    };
  },[]);

  // Reveal
  useEffect(()=>{
    const root=railRef.current; if(!root) return;
    const slides=[...root.querySelectorAll(".tl-slide")];
    
    // Immediately show all slides to prevent disappearing
    slides.forEach(s=>s.classList.add("has-entered"));
    
    // Force all slides to be visible after a short delay
    setTimeout(() => {
      slides.forEach(s=>s.classList.add("has-entered"));
    }, 100);
    
    const io=new IntersectionObserver(entries=>{
      entries.forEach(e=>{ 
        if(e.isIntersecting) {
          e.target.classList.add("has-entered");
        }
        // Don't remove the class when not intersecting to prevent disappearing
      });
    }, {
      root, 
      threshold: 0.05, // Very low threshold for better detection
      rootMargin: '100px' // Larger margin to prevent edge cases
    });
    
    slides.forEach(s=>io.observe(s)); 
    return ()=>io.disconnect();
  },[]);

  // Cursor parallax
  useEffect(()=>{
    const root=railRef.current; if(!root) return;
    let ticking=false;
    const setVars=(el,tx,ty,rx,ry)=>{ el.style.setProperty("--tx",tx); el.style.setProperty("--ty",ty); el.style.setProperty("--rx",rx); el.style.setProperty("--ry",ry); };
    const reset=(slide)=> slide && setVars(slide,"0px","0px","0deg","0deg");
    const onMove=e=>{
      if(ticking) return;
      const slide=e.target.closest(".tl-slide"); if(!slide) return;
      const media=slide.querySelector(".slide-media"); if(!media) return;
      ticking=true;
      window.requestAnimationFrame(()=>{ 
        const r=media.getBoundingClientRect(); const x=e.clientX-r.left, y=e.clientY-r.top;
        const nx=Math.max(-1,Math.min(1),(x/r.width)*2-1), ny=Math.max(-1,Math.min(1),(y/r.height)*2-1);
        const tx=Math.round(nx*10)+"px", ty=Math.round(ny*10)+"px", rx=Math.round(-ny*3)+"deg", ry=Math.round(nx*3)+"deg";
        setVars(slide,tx,ty,rx,ry); ticking=false; 
      });
    };
    const onLeave=e=>{ const slide=e.target.closest(".tl-slide"); reset(slide); };
    root.addEventListener("pointermove", onMove, {passive:true}); root.addEventListener("pointerleave", onLeave);
    return ()=>{ root.removeEventListener("pointermove", onMove); root.removeEventListener("pointerleave", onLeave); };
  },[]);

  // Loading screen effect
  useEffect(() => {
    // Add loading class to body
    document.body.classList.add('loading');
    
    const timer = setTimeout(() => {
      setIsLoading(false);
      // Remove loading class after fade out completes
      setTimeout(() => {
        document.body.classList.remove('loading');
      }, 600); // Match the fade-out transition duration
    }, 2500); // Show loading for 2.5 seconds

    return () => {
      clearTimeout(timer);
      document.body.classList.remove('loading');
    };
  }, []);

  const snapTo = useCallback((i) => {
    const rail = railRef.current; if(!rail) return;
    const slides = [...rail.querySelectorAll(".tl-slide")]; if(!slides[i]) return;
    
    // Check if we're on mobile (vertical scroll)
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
      // Vertical scrolling on mobile
      const target = slides[i].offsetTop - 20; // 20px offset for padding
      rail.scrollTo({ top: target, behavior: "smooth" });
    } else {
      // Horizontal scrolling on desktop
      const target = slides[i].offsetLeft + slides[i].clientWidth / 2 - rail.clientWidth / 2;
      rail.scrollTo({ left: target, behavior: "smooth" });
    }
    
    setActiveIndex(i);
  }, []);

  // Add keyboard navigation for sections
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prevIndex = Math.max(0, activeIndex - 1);
        snapTo(prevIndex);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const nextIndex = Math.min(SECTIONS.length - 1, activeIndex + 1);
        snapTo(nextIndex);
      }
    };

    // Only add keyboard navigation if not in a lightbox or modal
    if (!lightbox.open && !aboutModal) {
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, lightbox.open, aboutModal, snapTo]);

  // Hash navigation support
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      const sectionIndex = SECTIONS.findIndex(s => s.id === hash);
      if (sectionIndex !== -1) {
        snapTo(sectionIndex);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    // Check initial hash
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [snapTo]);

  // Currency conversion functionality
  useEffect(() => {
    const EX_RATE = siteData.pricing?.exchangeRatePHPperUSD || 56;
    let currentCurrency = ((navigator.language || '').toLowerCase().includes('en-us')) ? 'USD' : 'PHP';

    const fmtPHP = n => `₱${Number(n).toLocaleString('en-PH')}`;
    const fmtUSD = n => `$${Number(n).toLocaleString('en-US', { maximumFractionDigits: 0 })}`;

    function convert(phpAmount) {
      return currentCurrency === 'PHP' ? fmtPHP(phpAmount) : fmtUSD(Math.round(phpAmount / EX_RATE));
    }

    function renderPrices() {
      document.querySelectorAll('[data-price-php]').forEach(el => {
        const php = Number(el.getAttribute('data-price-php') || '0');
        if (el.tagName === 'SPAN') {
          el.textContent = convert(php);
        } else {
          const priceText = convert(php);
          if (el.textContent.includes('Starts at')) {
            el.innerHTML = `Starts at ${priceText}`;
          } else if (el.textContent.includes('/ month')) {
            el.innerHTML = `${priceText} / month`;
          } else if (el.textContent.includes('one-time')) {
            el.innerHTML = `${priceText} one-time`;
          } else {
            el.textContent = priceText;
          }
        }
      });

      document.querySelectorAll('[data-note-php]').forEach(el => {
        const php = Number(el.getAttribute('data-note-php') || '0');
        el.textContent = currentCurrency === 'PHP'
          ? `+ typical hosting ~${fmtPHP(php)}/mo`
          : `+ typical hosting ~${fmtUSD(Math.round(php / EX_RATE))}/mo`;
      });

      document.querySelectorAll('.currency-btn').forEach(b => 
        b.classList.toggle('active', b.dataset.currency === currentCurrency)
      );

      // Also convert inline prices inside collapsibles
      document.querySelectorAll('.inline-price[data-price-php]').forEach(el => {
        const php = Number(el.getAttribute('data-price-php') || '0');
        el.textContent = currentCurrency === 'PHP' 
          ? `₱${php.toLocaleString('en-PH')}` 
          : `$${Math.round(php / EX_RATE).toLocaleString('en-US')}`;
      });
    }

    function setupCurrencyToggle() {
      const currencyBtns = document.querySelectorAll('.currency-btn');
      currencyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          currentCurrency = btn.dataset.currency;
          renderPrices();
        });
      });
    }

    // Initial setup
    setTimeout(() => {
      setupCurrencyToggle();
      renderPrices();
    }, 100);

    return () => {
      // Cleanup event listeners
      document.querySelectorAll('.currency-btn').forEach(btn => {
        btn.removeEventListener('click', () => {});
      });
    };
  }, [activeIndex]); // Re-run when pricing section becomes active

  const openAboutModal = useCallback(() => {
    setAboutModal(true);
    document.body.style.overflow = "hidden";
  }, []);

  const closeAboutModal = useCallback(() => {
    setAboutModal(false);
    document.body.style.overflow = "";
  }, []);

  useEffect(() => {
    if (!aboutModal) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeAboutModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [aboutModal, closeAboutModal]);

  const renderSection = (section, idx) => {
    switch (section.type) {
      case "hero":
        return renderHeroSection();
      case "offer":
        return renderOfferSection();
      case "services":
        return renderServicesSection();
      case "projects":
        return renderProjectsSection();
      case "testimonials":
        return renderTestimonialsSection();
      case "pricing":
        return renderPricingSection();
      case "billboard":
        return renderBillboardSection();
      case "contact":
        return renderContactSection();
      default:
        return <div>Unknown section type</div>;
    }
  };

  const renderHeroSection = () => (
    <div className="hero-content">
      <div className="hero-text">
        <h1>{siteData.brand.name}</h1>
        <p className="hero-role">{siteData.brand.role}</p>
        <p className="hero-location">{siteData.brand.location}</p>
        <p className="hero-tagline">{siteData.brand.tagline}</p>
        <div className="hero-ctas">
          <a href={`mailto:${siteData.brand.email}?subject=Schedule%20a%20Call%20-%20${encodeURIComponent(window.location.hostname)}&body=Hi%20Ardon,%0A%0AI'd%20like%20to%20schedule%20a%20call%20to%20discuss%20my%20project.%0A%0APreferred%20times:%0A-%20%0A-%20%0A%0AProject%20details:%0A%0A%0AThanks!`} className="btn-primary">{siteData.brand.ctaPrimary}</a>
          <button onClick={() => snapTo(3)} className="btn-secondary">{siteData.brand.ctaSecondary}</button>
        </div>
        <p className="hero-quick-cta">Custom websites, e-commerce, SaaS platforms, and more.</p>
      </div>
      <div className="hero-visual">
        <div className="hero-image">
          <img src="/screens/ardongarcia.png" alt="Ardon Garcia" loading="lazy" />
        </div>
      </div>
    </div>
  );

  const renderOfferSection = () => (
    <>
      <div className="slide-media offer-media">
        <div className="offer-visual">
          <div className="code-mockup">
            <div className="code-header">
              <div className="code-dots">
                <span></span><span></span><span></span>
              </div>
              <div className="code-title">index.html</div>
            </div>
            <div className="code-body">
              <div className="code-line"><span className="code-tag">&lt;!DOCTYPE</span> <span className="code-attr">html</span><span className="code-tag">&gt;</span></div>
              <div className="code-line"><span className="code-tag">&lt;html</span> <span className="code-attr">lang="en"</span><span className="code-tag">&gt;</span></div>
              <div className="code-line"><span className="code-tag">&lt;head&gt;</span></div>
              <div className="code-line indent"><span className="code-tag">&lt;meta</span> <span className="code-attr">charset="UTF-8"</span><span className="code-tag">&gt;</span></div>
              <div className="code-line indent"><span className="code-tag">&lt;title&gt;</span>Your Site<span className="code-tag">&lt;/title&gt;</span></div>
              <div className="code-line"><span className="code-tag">&lt;/head&gt;</span></div>
              <div className="code-line"><span className="code-tag">&lt;body&gt;</span></div>
              <div className="code-line indent"><span className="code-tag">&lt;h1&gt;</span>Beautiful & Fast<span className="code-tag">&lt;/h1&gt;</span></div>
              <div className="code-line"><span className="code-tag">&lt;/body&gt;</span></div>
              <div className="code-line"><span className="code-tag">&lt;/html&gt;</span></div>
            </div>
          </div>
          <div className="floating-icons">
            <div className="icon-badge">⚡</div>
            <div className="icon-badge">📱</div>
            <div className="icon-badge">🔒</div>
          </div>
        </div>
        <div className="media-fg" aria-hidden></div>
        <div className="media-gloss"></div>
      </div>
      <div className="slide-info">
        <div className="section-overline">{siteData.offer.overline}</div>
        <h2 className="slide-title"><span className="title-accent"></span>{siteData.offer.title}</h2>
        <p className="slide-blurb">{siteData.offer.blurb}</p>
        <div className="offer-bullets">
          {siteData.offer.bullets.map((bullet, i) => (
            <div key={i} className="offer-bullet">
              <div className="bullet-icon">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z" fill="currentColor"/>
                </svg>
              </div>
              <div>
                <strong>{bullet.title}</strong>
                <span>{bullet.text}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="offer-badges">
          {siteData.offer.badges.map((badge, i) => (
            <span key={i} className="use-case-badge">{badge}</span>
          ))}
        </div>
        <a href={`mailto:${siteData.brand.email}?subject=Project%20Inquiry%20-%20${encodeURIComponent(window.location.hostname)}&body=Hi%20Ardon,%0A%0AI'm%20interested%20in%20your%20services.%20Let's%20schedule%20a%20call%20to%20discuss:%0A%0AProject%20type:%20%0ATimeline:%20%0ABudget%20range:%20%0A%0APreferred%20call%20times:%0A-%20%0A-%20%0A%0AAdditional%20details:%0A%0A%0AThanks!`} className="btn-primary">{siteData.offer.button}</a>
      </div>
    </>
  );

  const renderServicesSection = () => (
    <div className="services-content">
      <div className="services-header">
        <div className="section-overline">{siteData.services.overline}</div>
        <h2 className="section-title">{siteData.services.title}</h2>
        <p className="section-intro">{siteData.services.intro}</p>
      </div>
      <div className="services-grid">
        {siteData.services.items.map((service, i) => (
          <a key={i} href={service.link} className="service-card">
            <div className="service-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
                <path d="M9 9h6v6H9z" fill="currentColor"/>
              </svg>
            </div>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </a>
        ))}
      </div>
    </div>
  );

  const renderProjectsSection = () => (
    <div className="projects-content">
      <div className="projects-header">
        <div className="section-overline">{siteData.projects.overline}</div>
        <h2 className="section-title">{siteData.projects.title}</h2>
      </div>
      <div className="projects-grid">
        {CASES.map((project, i) => (
          <div key={project.id} className="project-card">
                          <div className="project-media" onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                // Navigate to project landing page if available, otherwise open lightbox
                if (project.id === 'vme' || project.id === 'bizcore' || project.id === 'avgmarket' || project.id === 'avgrestaurant') {
                  window.location.hash = project.id;
                } else {
                  openLightbox(project.id, 0);
                }
              }}>
                <img src={project.media[0]} alt={`${project.title} preview`} loading="lazy" />
                <div className="project-overlay" onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  // Navigate to project landing page if available, otherwise open lightbox
                  if (project.id === 'vme' || project.id === 'bizcore' || project.id === 'avgmarket' || project.id === 'avgrestaurant') {
                    window.location.hash = project.id;
                  } else {
                    openLightbox(project.id, 0);
                  }
                }}>
                  <span>
                    {project.id === 'vme' || project.id === 'bizcore' || project.id === 'avgmarket' || project.id === 'avgrestaurant' ? 'Visit Landing Page' : 'View Project Details'}
                  </span>
                </div>
              </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.blurb}</p>
              <div className="project-tags">
                {project.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTestimonialsSection = () => (
    <div className="testimonials-content">
      <div className="testimonials-header">
        <div className="section-overline">TESTIMONIALS</div>
        <h2 className="section-title">What Clients Say</h2>
      </div>
      <div className="testimonials-grid">
        {siteData.testimonials.map((testimonial, i) => (
          <div key={i} className="testimonial-card">
            <div className="testimonial-quote">"{testimonial.quote}"</div>
            <div className="testimonial-author">
              <strong>{testimonial.author}</strong>
              <span>{testimonial.role}, {testimonial.company}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderPricingSection = () => (
    <div className="pricing-content">
      <div className="pricing-header">
        <div className="section-overline">{siteData.pricing.overline}</div>
        <h2 className="section-title">{siteData.pricing.title}</h2>
        <div className="currency-switch">
          <button data-currency="PHP" className="currency-btn active">PHP ₱</button>
          <button data-currency="USD" className="currency-btn">USD $</button>
        </div>
        <div className="trust-strip">14-day bug-fix warranty • Sub-second performance targets</div>
        <p className="pricing-note">{siteData.pricing.note}</p>
        <p className="pricing-helper">Not sure which plan to choose? Start with the Starter Website—upgrade anytime.</p>
      </div>
      <div className="pricing-grid">
        {siteData.pricing.plans.map((plan, i) => (
          <div key={i} className={`pricing-card ${plan.featured ? 'featured' : ''}`}>
            {plan.featured && <div className="featured-badge">Most Popular</div>}
            <h3>{plan.name}</h3>
            <p className="plan-best-for">
              Best for: {
                plan.name === 'Starter Website' ? 'Portfolios, Wedding/RSVP, Events' :
                plan.name === 'Lump Sum' ? 'Small Business Sites' :
                plan.name === 'Monthly Care' ? 'Ongoing Updates & Support' :
                plan.name === 'eCommerce' ? 'Online Stores' : ''
              }
            </p>
            <div className="pricing-price">
              {plan.priceType === 'starts' ? `Starts at ` : ''}
              <span data-price-php={plan.price}></span>
              {plan.priceType === 'month' ? ' / month' : plan.priceType === 'one-time' ? ' one-time' : ''}
            </div>
            <p className="pricing-subtext" 
               {...((plan.name === 'Lump Sum' || plan.name === 'Starter Website') ? { 'data-note-php': plan.subtext } : {})}>
              {(plan.name === 'Lump Sum' || plan.name === 'Starter Website') ? '+ typical hosting ~₱1,500/mo' : plan.subtext}
            </p>
            <ul className="pricing-features">
              {plan.features.map((feature, j) => (
                <li key={j} className={feature.ok === false ? 'disabled' : feature.ok === 'add' ? 'addon' : 'included'}>
                  <span className="feature-icon">
                    {feature.ok === false ? '×' : feature.ok === 'add' ? '+' : '✓'}
                  </span>
                  {feature.label}
                </li>
              ))}
            </ul>
            
            {plan.name === 'Starter Website' && (
              <details className="plan-collapsible" data-plan="starter" aria-label="Starter Website details">
                <summary>
                  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15l-7-7h14z"/></svg>
                  Scope & Timeline
                </summary>
                <div className="collapsible-body">
                  <h4>What's included</h4>
                  <ul>
                    <li>Up to <strong>3 pages</strong> (e.g., Home, About, Contact)</li>
                    <li><strong>Custom responsive design</strong> (no templates)</li>
                    <li><strong>Basic SEO</strong>: titles/meta, OG tags, sitemap, robots.txt</li>
                    <li><strong>Fast & secure</strong> static build (HTML/CSS/JS), WebP + lazy-load</li>
                    <li><strong>Contact form</strong> (AJAX + mailto fallback)</li>
                    <li><strong>1 round of revisions</strong> (send one consolidated list)</li>
                    <li><strong>Analytics-ready</strong> (GA4 hook—client provides ID)</li>
                    <li><strong>14-day bug-fix warranty</strong> after launch</li>
                  </ul>

                  <p className="muted"><em>Not included:</em> domain, hosting, copywriting, logo/brand, advanced SEO, CMS/blog, complex animations/integrations.</p>

                  <h4>Timeline (7–10 working days)</h4>
                  <ol>
                    <li><strong>Day 0:</strong> Kickoff + content handoff</li>
                    <li><strong>Day 1–2:</strong> Wireframe & visual direction</li>
                    <li><strong>Day 3–6:</strong> Build + performance pass</li>
                    <li><strong>Day 7:</strong> Review (1 batched feedback list)</li>
                    <li><strong>Day 8–9:</strong> Revisions</li>
                    <li><strong>Day 10:</strong> Launch & handoff</li>
                  </ol>
                  <p className="muted">Timeline assumes content is ready on Day 0.</p>

                  <h4>Add-ons</h4>
                  <ul>
                    <li>Extra page: <span data-price-php="4000" className="inline-price"></span> / page</li>
                    <li>Blog/CMS setup: <span data-price-php="15000" className="inline-price"></span></li>
                    <li>Copywriting: <span data-price-php="1500" className="inline-price"></span> / page</li>
                    <li>Logo/brand refresh (starter): <span data-price-php="5000" className="inline-price"></span></li>
                    <li>Basic SEO boost: <span data-price-php="8000" className="inline-price"></span></li>
                    <li>Analytics + cookie banner: <span data-price-php="3000" className="inline-price"></span></li>
                    <li>Hosting/domain setup (excl. fees): <span data-price-php="2000" className="inline-price"></span></li>
                    <li>Rush (≤5 business days): +30%</li>
                    <li>Ongoing Care Plan: <span data-price-php="5500" className="inline-price"></span> / month</li>
                  </ul>

                  <h4>Payment & revisions</h4>
                  <p><strong>Payment:</strong> 50% deposit to start, 50% before launch.</p>
                  <p><strong>Revision policy:</strong> 1 round included (batched list). Extra rounds or major scope changes: <span data-price-php="2000" className="inline-price"></span> / round.</p>

                  <div className="mini-cta">
                    <button onClick={() => snapTo(7)} className="button button-outline">Book the Starter Website</button>
                    <p className="trust">Remote-first • Serving clients worldwide • UTC+8</p>
                  </div>
                </div>
              </details>
            )}
            
            <a href={`mailto:${siteData.brand.email}?subject=${encodeURIComponent(plan.name + ' Plan Inquiry')}&body=Hi%20Ardon,%0A%0AI'm%20interested%20in%20the%20${encodeURIComponent(plan.name)}%20plan.%20Let's%20schedule%20a%20call%20to%20discuss:%0A%0AProject%20details:%0A%0ATimeline:%20%0A%0APreferred%20call%20times:%0A-%20%0A-%20%0A%0AQuestions:%0A%0A%0AThanks!`} className="btn-primary">{plan.cta}</a>
          </div>
        ))}
      </div>
    </div>
  );

  const renderBillboardSection = () => (
    <div className="billboard-content">
      <div className="billboard-bg">
        <svg viewBox="0 0 1200 200" className="wave-bg">
          <path d="M0,100 C150,200 350,0 600,100 C850,200 1050,0 1200,100 L1200,200 L0,200 Z" fill="currentColor"/>
        </svg>
      </div>
      <div className="billboard-text">
        <h2>{siteData.billboard.title}</h2>
        <a href={`mailto:${siteData.brand.email}?subject=Let's%20Get%20Started%20-%20Project%20Inquiry&body=Hi%20Ardon,%0A%0AI'm%20ready%20to%20get%20started%20on%20my%20project!%20Let's%20schedule%20a%20call%20to%20discuss:%0A%0AProject%20type:%20%0ATimeline:%20%0ABudget:%20%0A%0APreferred%20call%20times:%0A-%20%0A-%20%0A%0AProject%20details:%0A%0A%0AThanks!`} className="btn-primary large">{siteData.billboard.button}</a>
      </div>
    </div>
  );

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [contactStatus, setContactStatus] = useState('');

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactStatus('sending');
    
    try {
      // AJAX submission would go here
      // For now, we'll simulate and fallback to mailto
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Fallback to mailto
      const subject = encodeURIComponent(`Contact from ${contactForm.name}`);
      const body = encodeURIComponent(`Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\nMessage:\n${contactForm.message}`);
      window.location.href = `mailto:${siteData.brand.email}?subject=${subject}&body=${body}`;
      
      setContactStatus('success');
      setContactForm({ name: '', email: '', message: '' });
    } catch (error) {
      setContactStatus('error');
    }
  };

  const renderContactSection = () => (
    <div className="contact-content">
      <div className="contact-info">
        <h2>Get In Touch</h2>
        <p>Ready to start your project? Let's discuss your needs and create something amazing together.</p>
        <div className="contact-details">
          <div className="contact-item">
            <strong>Email</strong>
            <span>{siteData.brand.email}</span>
          </div>
          <div className="contact-item">
            <strong>Phone</strong>
            <span>{siteData.brand.phone}</span>
          </div>
          <div className="contact-item">
            <strong>Location</strong>
            <span>{siteData.brand.location}</span>
          </div>
          <div className="contact-item">
            <strong>Timezone</strong>
            <span>{siteData.brand.timezone}</span>
          </div>
        </div>
      </div>
      <form className="contact-form" onSubmit={handleContactSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            value={contactForm.name}
            onChange={(e) => setContactForm(prev => ({...prev, name: e.target.value}))}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={contactForm.email}
            onChange={(e) => setContactForm(prev => ({...prev, email: e.target.value}))}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            rows="5"
            value={contactForm.message}
            onChange={(e) => setContactForm(prev => ({...prev, message: e.target.value}))}
            required
          ></textarea>
        </div>
        <button type="submit" className="btn-primary" disabled={contactStatus === 'sending'}>
          {contactStatus === 'sending' ? 'Sending...' : 'Send Message'}
        </button>
        {contactStatus === 'success' && (
          <p className="form-status success">Message sent successfully!</p>
        )}
        {contactStatus === 'error' && (
          <p className="form-status error">Failed to send message. Please try again.</p>
        )}
      </form>
    </div>
  );

  return (<>
    {/* Loading Screen */}
    <div className={`loading-screen ${!isLoading ? 'fade-out' : ''}`}>
      <div className="loading-logo">{PROFILE.mark}</div>
      <div className="loading-text">Ardon Garcia</div>
      <div className="loading-bar">
        <div className="loading-progress"></div>
      </div>
    </div>

    <header className="tl-nav">
      <div className="tl-brand"><span className="tl-logo">{PROFILE.mark}</span><span className="tl-sep">/</span><span className="tl-strap">{PROFILE.strap}</span></div>
      <nav className="tl-links">
        <button className="chip" onClick={() => snapTo(1)}>What I Offer</button>
        <button className="chip" onClick={() => snapTo(2)}>Services</button>
        <button className="chip" onClick={() => snapTo(3)}>Projects</button>
        <button className="chip" onClick={() => snapTo(5)}>Pricing</button>
        <button className="chip" onClick={() => snapTo(7)}>Contact</button>
        <button className="chip" onClick={openAboutModal}>About Me</button>
      </nav>
    </header>

    <div className="tl-marquee" aria-hidden>
      <div className="tl-marquee-track">
        {Array.from({length:4}).map((_,i)=>(<span key={i}>DESIGN · BUILD · AUTOMATE ·</span>))}
      </div>
    </div>

    <nav className="tl-dots" aria-label="Slide navigation">
      {SECTIONS.map((s,i)=>(
        <button key={s.id} className={`dot ${i===activeIndex?"is-active":""}`} aria-label={`Go to ${s.title}`}
          aria-current={i===activeIndex?"true":"false"} onClick={(e)=>{ e.stopPropagation(); snapTo(i); }} />
      ))}
    </nav>

    <main className="tl-wrap tl-wrap--slides">
      <section className="tl-rail" ref={railRef} aria-label="Portfolio">
        {SECTIONS.map((section,idx)=>(
          <article className={`tl-slide ${idx===activeIndex?"is-active":""}`} data-group={section.id} key={section.id} id={section.id}>
            {renderSection(section, idx)}
          </article>
        ))}
      </section>

      {lightbox.open && (
        <div className="lb" onClick={closeLightbox} aria-modal="true" role="dialog">
          <div className="lb-inner" onClick={(e)=>e.stopPropagation()}>
            <button className="lb-x" onClick={closeLightbox} aria-label="Close">×</button>
            <button className="lb-nav prev" onClick={()=>stepLightbox(-1)} aria-label="Previous">‹</button>
            <img className="lb-img" src={lightbox.src} alt="" />
            <button className="lb-nav next" onClick={()=>stepLightbox(+1)} aria-label="Next">›</button>
          </div>
        </div>
      )}
    </main>

    <footer className="tl-foot">
      © {new Date().getFullYear()} Ardon Garcia — React + Vite
      <br />
      <small>{siteData.brand.tagline}</small>
      <br />
      <small>Need a quick one-page site? I can ship in days.</small>
    </footer>

    {/* About Me Modal */}
    {aboutModal && (
      <div className="lb" onClick={closeAboutModal} aria-modal="true" role="dialog">
        <div className="lb-inner about-modal" onClick={(e)=>e.stopPropagation()}>
          <button className="lb-x" onClick={closeAboutModal} aria-label="Close">×</button>
          <div className="about-content">
            <h2>Ardon Garcia</h2>
            <p className="subtitle">NHA Camarin Barangay 175 Caloocan City</p>
            
            <div className="about-section">
              <h3>Executive Summary</h3>
              <p>Versatile IT professional with expertise in IT Management, System Configuration, and Custom Application Development. Demonstrated success in designing, deploying, and maintaining digital solutions that enhance operational efficiency, client engagement, and data integrity. Proven ability to lead cross-functional teams, translate complex business requirements into scalable technical solutions, and ensure seamless adoption through comprehensive end-user training. Passionate about developing innovative, secure, and high-performing IT systems that drive measurable business growth.</p>
            </div>
            
            <div className="about-section">
              <h3>Core Skills</h3>
              <div className="skills-grid">
                <div className="skill-category">
                  <h4>💻 Development & Tools</h4>
                  <p>Node.js, Claude, Python, Cursor, SQL, ChatGPT, EJS, N8N, Microsoft Office, XML, Windsurf, JSON, Cline, Google Workspace, Dreamflow</p>
                </div>
                <div className="skill-category">
                  <h4>📊 Business & IT Systems</h4>
                  <p>CRM Management, POS Systems, Chatbot Configuration, ITSM, Compensation Software, AI Automation</p>
                </div>
                <div className="skill-category">
                  <h4>🛠 Technical Expertise</h4>
                  <p>Network Protocols, System Troubleshooting, System Administration, Data Validation & Formatting</p>
                </div>
                <div className="skill-category">
                  <h4>🤝 Collaboration Tools</h4>
                  <p>JIRA, Google Sheets, Excel, Pancake (POS, ChatBot, CRM)</p>
                </div>
                <div className="skill-category">
                  <h4>📚 Additional Skills</h4>
                  <p>End-user Support & Training, Technical Documentation, Workflow Optimization</p>
                </div>
              </div>
            </div>

            <div className="about-section">
              <h3>Work Experience</h3>
              <div className="experience-item">
                <div className="experience-title">IT Support Specialist</div>
                <div className="experience-company">Vintel Med Enterprises</div>
                <div className="experience-duration">May 2024 – Present</div>
                <div className="experience-desc">Designed and successfully launched custom application to streamline sales operations, inventory management, and client engagement. Led comprehensive system configuration, data integration, and process automation initiatives resulting in improved operational efficiency.</div>
              </div>
              
              <div className="experience-item">
                <div className="experience-title">Configuration Analyst</div>
                <div className="experience-company">Willis Towers Watson</div>
                <div className="experience-duration">March 2023 – April 2024</div>
                <div className="experience-desc">Successfully translated complex business requirements into precise technical configurations. Managed sophisticated data workflows, validation processes, and formatting procedures.</div>
              </div>
              
              <div className="experience-item">
                <div className="experience-title">Technical Support Representative</div>
                <div className="experience-company">TechMahindra</div>
                <div className="experience-duration">July 2022 – December 2022</div>
                <div className="experience-desc">Resolved complex technical issues with exceptional efficiency, earning recognition as top performer. Provided outstanding customer service and technical support.</div>
              </div>
            </div>

            <div className="about-section">
              <h3>Education</h3>
              <ul>
                <li>Bachelor of Science in Computer Science — AMA Computer College (November 2021)</li>
                <li>Technical-Vocational (Programmer Track) — AMA Senior High School (April 2018)</li>
              </ul>
            </div>

            <div className="about-section">
              <h3>Certifications</h3>
              <ul>
                <li>Cisco CCNA Routing & Switching (Introduction & Essentials) — 2019</li>
                <li>Java GUI Development — 2019</li>
                <li>Financial Management & Business Forecasting — 2021</li>
              </ul>
            </div>

            <div className="about-section">
              <h3>Contact Information</h3>
              <p><strong>📧 Email:</strong> <a href="mailto:dev@ardongarcia.space">dev@ardongarcia.space</a></p>
              <p><strong>📱 Phone:</strong> +63 991 4866 906</p>
              <div className="contact-links">
                <a href="https://www.linkedin.com/in/ardongarcia" target="_blank" rel="noreferrer">LinkedIn</a>
                <a href="https://ardongarcia.space" target="_blank" rel="noreferrer">Portfolio</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    )}
  </>);
}
