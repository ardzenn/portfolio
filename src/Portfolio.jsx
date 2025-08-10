import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";

const PROFILE = {
  email: "dev@ardongarcia.space",
  resume: "/Resume_Ardon_Garcia.pdf",
  github: "https://github.com/ardzenn",
  linkedin: "https://www.linkedin.com/in/ardongarcia",
  mark: "AG",
  strap: "Ardon Garcia",
};

const CASES = [
  { id: "vme", title: "VME Portal", brand: "Vintel Med",
    tags: ["Node.js","Express","MongoDB","Socket.IO","EJS","Chart.js"],
    blurb: "Field operations portal with order booking, invoicing, collections, and performance reports. Real-time chat, notifications, and analytics dashboard. Role-based access with admin tools. Contact for full demo.",
    media: ["/screens/vme-1.jpg","/screens/vme-2.jpg","/screens/vme-3.jpg","/screens/bookordefr.png","/screens/checkin.png","/screens/clientmasterlist.png","/screens/companyfeed.png","/screens/inventorymanagement.png","/screens/ordermanagement.png","/screens/productgallery.png"] },
  { id: "bizcore", title: "BizCore", brand: "SME Ops",
    tags: ["React","TypeScript","Express","PostgreSQL","Drizzle ORM","Tailwind CSS"],
    blurb: "Modern POS system and business dashboard with real-time analytics, product management, and multi-business support. Built with React, TypeScript, and PostgreSQL.",
    media: ["/screens/bizcore-1.png","/screens/bizcore-2.png"] },
  { id: "ai", title: "AI Automations", brand: "Ops/Marketing",
    tags: ["n8n","Node.js","Google Sheets API"],
    blurb: "Automated multi-platform social media analytics—pulls Facebook, Twitter, and LinkedIn data weekly, formats it, and delivers a unified report via Google Sheets and email.",
    media: ["/screens/n8n.png"] },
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
    let startScroll = 0;
    let hasMoved = false;
    const onPointerDown=e=>{ 
      if(e.target.closest("button") || e.target.closest(".slide-media")) return; 
      isDragging=true; 
      hasMoved=false;
      startX=e.clientX; 
      startScroll=el.scrollLeft; 
      el.style.cursor="grabbing"; 
      el.setPointerCapture(e.pointerId); 
    };
    const onPointerMove=e=>{ 
      if(!isDragging) return; 
      const dx = e.clientX - startX;
      if(Math.abs(dx) > 5) hasMoved = true;
      el.scrollLeft = startScroll - dx;
    };
    const onPointerUp=()=>{ 
      isDragging=false; 
      el.style.cursor=""; 
    };
    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", onPointerUp);
    return ()=>{ 
      el.removeEventListener("pointerdown", onPointerDown); 
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", onPointerUp);
    };
  },[]);

  // Reveal
  useEffect(()=>{
    const root=railRef.current; if(!root) return;
    const slides=[...root.querySelectorAll(".tl-slide")];
    slides.forEach(s=>s.classList.add("has-entered"));
    const io=new IntersectionObserver(entries=>entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add("has-entered"); }), {root, threshold:0.35});
    slides.forEach(s=>io.observe(s)); return ()=>io.disconnect();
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
    const target = slides[i].offsetLeft + slides[i].clientWidth / 2 - rail.clientWidth / 2;
    rail.scrollTo({ left: target, behavior: "smooth" });
    setActiveIndex(i);
  }, []);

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
        <a className="chip" href={`mailto:${PROFILE.email}`}>Email</a>
        <button className="chip" onClick={openAboutModal}>About Me</button>
        <a className="chip" href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a className="chip" href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a>
      </nav>
    </header>

    <div className="tl-marquee" aria-hidden>
      <div className="tl-marquee-track">
        {Array.from({length:8}).map((_,i)=>(<span key={i}>DESIGN · BUILD · AUTOMATE ·</span>))}
      </div>
    </div>

    <nav className="tl-dots" aria-label="Slide navigation">
      {CASES.map((c,i)=>(
        <button key={c.id} className={`dot ${i===activeIndex?"is-active":""}`} aria-label={`Go to ${c.title}`}
          aria-current={i===activeIndex?"true":"false"} onClick={(e)=>{ e.stopPropagation(); snapTo(i); }} />
      ))}
    </nav>

    <main className="tl-wrap tl-wrap--slides">
      <section className="tl-rail" ref={railRef} aria-label="Work">
        {CASES.map((c,idx)=>(
          <article className={`tl-slide ${idx===activeIndex?"is-active":""}`} data-group={c.id} key={c.id}>
            <div className="slide-media" onClick={() => {
              if (c.id === 'vme') {
                window.location.hash = 'vme';
              } else if (c.id === 'bizcore') {
                window.location.hash = 'bizcore';
              } else {
                openLightbox(c.id, 0);
              }
            }} role="button" tabIndex={0}>
              <img src={c.media[0]} alt={`${c.title} hero`} loading="lazy" />
              <div className="media-fg" aria-hidden></div>
              <div className="media-gloss"></div>
            </div>
            <div className="slide-info">
              <h2 className="slide-title"><span className="title-accent"></span>{c.title}</h2>
              <div className="slide-meta">
                <div><span className="muted">Brand</span><strong>{c.brand}</strong></div>
                <div><span className="muted">Stack</span><strong>{c.tags.join(" · ")}</strong></div>
              </div>
              <p className="slide-blurb">{c.blurb}</p>
              {c.media.length>1 && (
                <div className="slide-thumbs">
                  {c.media.slice(1,5).map((src,i)=>(
                    <button className="thumb" key={src} onClick={()=>openLightbox(c.id, i+1)} aria-label={`Open ${c.title} image ${i+2}`}>
                      <img src={src} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
            </div>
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

    <footer className="tl-foot">© {new Date().getFullYear()} Ardon Garcia — React + Vite</footer>

    {/* About Me Modal */}
    {aboutModal && (
      <div className="lb" onClick={closeAboutModal} aria-modal="true" role="dialog">
        <div className="lb-inner about-modal" onClick={(e)=>e.stopPropagation()}>
          <button className="lb-x" onClick={closeAboutModal} aria-label="Close">×</button>
          <div className="about-content">
            <h2>Ardon Garcia</h2>
            <p className="subtitle">NHA Building 3 Residence 2, Barangay 175, Caloocan City</p>
            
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
