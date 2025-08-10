import React, { useEffect, useState, useCallback, useMemo } from "react";

export default function VMEPage(){
  const [currentSlide, setCurrentSlide] = useState(0);
  const [lightbox, setLightbox] = useState({ open: false, src: "", alt: "" });
  const [aboutModal, setAboutModal] = useState(false);
  
  const galleryImages = useMemo(() => [
    { src: "/screens/vme-3.jpg", alt: "VME screen 3" },
    { src: "/screens/vme-1.jpg", alt: "VME screen 1" },
    { src: "/screens/bookordefr.png", alt: "Order booking form" },
    { src: "/screens/checkin.png", alt: "Check-in interface" },
    { src: "/screens/clientmasterlist.png", alt: "Client master list" },
    { src: "/screens/companyfeed.png", alt: "Company feed dashboard" },
    { src: "/screens/inventorymanagement.png", alt: "Inventory management" },
    { src: "/screens/ordermanagement.png", alt: "Order management" },
    { src: "/screens/productgallery.png", alt: "Product gallery" }
  ], []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % galleryImages.length);
  }, [galleryImages.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  }, [galleryImages.length]);

  const openLightbox = useCallback((src, alt) => {
    setLightbox({ open: true, src, alt });
    document.body.style.overflow = "hidden";
  }, []);

  const closeLightbox = useCallback(() => {
    setLightbox({ open: false, src: "", alt: "" });
    document.body.style.overflow = "";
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
    document.title = "VME Portal — Field Operations Management";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.content = "VME Portal: Field operations portal with order booking, invoicing, collections, and performance reports. Offline-first workflow for mobile teams.";
    
    // Preload next/previous images for smoother transitions
    const preloadImage = (src) => {
      const img = new Image();
      img.src = src;
    };
    
    const nextIndex = (currentSlide + 1) % galleryImages.length;
    const prevIndex = (currentSlide - 1 + galleryImages.length) % galleryImages.length;
    preloadImage(galleryImages[nextIndex].src);
    preloadImage(galleryImages[prevIndex].src);
  }, [currentSlide, galleryImages]);

  useEffect(() => {
    if (!lightbox.open) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox.open]);

  useEffect(() => {
    if (!aboutModal) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeAboutModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [aboutModal, closeAboutModal]);
  return (
    <div className="page">
      <header className="tl-nav">
        <div className="tl-brand" onClick={() => window.location.hash = ''} style={{ cursor: 'pointer' }}>
          <span className="tl-logo">AG</span><span className="tl-sep">/</span><span className="tl-strap">Ardon Garcia</span>
        </div>
        <nav className="tl-links">
          <a className="chip" href="mailto:dev@ardongarcia.space">Email</a>
          <button className="chip" onClick={openAboutModal}>About Me</button>
          <a className="chip" href="https://www.linkedin.com/in/ardongarcia" target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="chip" href="https://github.com/ardzenn" target="_blank" rel="noreferrer">GitHub</a>
        </nav>
      </header>

      <section className="hero">
        <div>
                        <h1>VME Portal</h1>
              <p>From order booking to performance reports — a single portal for field and back-office teams.
                 Real-time chat, notifications, and analytics dashboard. Built with Node.js, Express, and MongoDB. Contact for full demo to see all features.</p>
          <div className="cta-row">
            <a className="btn" href="mailto:dev@ardongarcia.space">Request a demo</a>
            <a className="btn outline" href="#contact">Contact</a>
          </div>
        </div>
        <div className="hero-media">
          <img src="/screens/vme-1.jpg" alt="VME dashboard" />
        </div>
      </section>

      <section className="section">
        <h2>What it does</h2>
        <div className="features">
          <div className="card"><strong>Order booking & invoicing</strong><p>Create orders fast with clean forms and validations.</p></div>
          <div className="card"><strong>Collections & statements</strong><p>Track collections with clear ledgers and summaries.</p></div>
          <div className="card"><strong>Real-time chat</strong><p>Built-in messaging system for team communication.</p></div>
          <div className="card"><strong>Analytics dashboard</strong><p>Chart.js powered analytics with performance insights.</p></div>
          <div className="card"><strong>User management</strong><p>Role-based access control with admin tools.</p></div>
          <div className="card"><strong>Notifications</strong><p>Real-time notifications and push alerts.</p></div>
        </div>
      </section>

      <section className="section">
        <h2>Highlights</h2>
        <div className="kpis">
          <div className="kpi">Socket.IO real-time</div>
          <div className="kpi">Chart.js analytics</div>
          <div className="kpi">MongoDB database</div>
          <div className="kpi">Express backend</div>
        </div>
      </section>

      <section className="section">
        <h2>Gallery</h2>
        <div className="slideshow">
          <div className="slideshow-container">
            <img 
              src={galleryImages[currentSlide].src} 
              alt={galleryImages[currentSlide].alt}
              className="slideshow-image"
              onClick={() => openLightbox(galleryImages[currentSlide].src, galleryImages[currentSlide].alt)}
              style={{ cursor: "pointer" }}
            />
            <button className="slideshow-btn prev" onClick={prevSlide}>‹</button>
            <button className="slideshow-btn next" onClick={nextSlide}>›</button>
          </div>
          <div className="slideshow-dots">
            {galleryImages.map((_, index) => (
              <button
                key={index}
                className={`slideshow-dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>
          <div className="slideshow-caption">
            {galleryImages[currentSlide].alt} ({currentSlide + 1} of {galleryImages.length})
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div>
          <h2>Contact</h2>
          <p>Tell me about your team and use-case. I’ll reply with a short plan and options.</p>
          <p><a href="mailto:dev@ardongarcia.space">dev@ardongarcia.space</a></p>
        </div>
        <form onSubmit={(e)=>{ e.preventDefault(); alert('Thanks! I’ll get back to you.'); }}>
          <input placeholder="Your name" required />
          <input placeholder="Company" />
          <input placeholder="Email" type="email" required />
          <textarea placeholder="What do you need?" />
          <div className="cta-row"><button className="btn" type="submit">Send</button></div>
        </form>
      </section>

      <footer className="tl-foot">© {new Date().getFullYear()} VME Portal · Ardon Garcia</footer>

      {lightbox.open && (
        <div className="lb" onClick={closeLightbox} aria-modal="true" role="dialog">
          <div className="lb-inner" onClick={(e)=>e.stopPropagation()}>
            <button className="lb-x" onClick={closeLightbox} aria-label="Close">×</button>
            <img className="lb-img" src={lightbox.src} alt={lightbox.alt} />
          </div>
        </div>
      )}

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
    </div>
  );
}
