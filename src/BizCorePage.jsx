import React, { useState, useEffect } from "react";

// Copy constants for easy editing
const COPY = {
  meta: {
    title: "BizCore — POS & Dashboard",
    description: "Simple POS system with real-time dashboard for your business operations."
  },
  hero: {
    headline: "POS & Dashboard in one.",
    subline: "Sell, track, and manage your business from a single platform.",
    primaryCTA: "Get Started",
    secondaryCTA: "See Demo"
  },
  features: [
    {
      title: "Point of Sale",
      description: "Complete POS interface with cart management and checkout.",
      icon: "💳"
    },
    {
      title: "Business Dashboard",
      description: "Real-time analytics and sales tracking with charts.",
      icon: "📊"
    },
    {
      title: "Product Management",
      description: "Add, edit, and manage products across multiple businesses.",
      icon: "📦"
    },
    {
      title: "Multi-Business Support",
      description: "Manage multiple businesses from one dashboard.",
      icon: "🏢"
    }
  ],
  
};

export default function BizCorePage() {
  const [formData, setFormData] = useState({ name: "", email: "", company: "" });
  const [formStatus, setFormStatus] = useState("");
  const [aboutModal, setAboutModal] = useState(false);

  // Smooth scroll for navigation
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const openAboutModal = () => {
    setAboutModal(true);
    document.body.style.overflow = "hidden";
  };

  const closeAboutModal = () => {
    setAboutModal(false);
    document.body.style.overflow = "";
  };

  // Form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus("sending");
    
    // Send email using mailto link
    const subject = "BizCore Demo Request";
    const body = `Name: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company}\n\nI'm interested in trying BizCore. Please send me setup instructions.`;
    const mailtoLink = `mailto:dev@ardongarcia.space?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Open email client
    window.open(mailtoLink);
    
    // Show success message
    setTimeout(() => {
      setFormStatus("success");
      setFormData({ name: "", email: "", company: "" });
    }, 500);
  };

  // Set page title and enable scrolling
  useEffect(() => {
    document.title = COPY.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.content = COPY.meta.description;
    
    document.documentElement.classList.add('bizcore-active');
    
    return () => {
      document.documentElement.classList.remove('bizcore-active');
    };
  }, []);

  useEffect(() => {
    if (!aboutModal) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeAboutModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [aboutModal]);

  return (
    <div className="bizcore-page">
      {/* Header */}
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

      {/* Hero Section */}
      <section className="bc-hero">
        <div className="bc-container">
          <div className="bc-hero-content">
            <div className="bc-hero-text">
              <h1 className="bc-hero-headline">{COPY.hero.headline}</h1>
              <p className="bc-hero-subline">{COPY.hero.subline}</p>
              
                             <div className="bc-hero-ctas">
                 <button className="bc-btn bc-btn-primary bc-btn-large" onClick={() => scrollToSection('contact')}>
                   {COPY.hero.primaryCTA}
                 </button>
                 <button className="bc-btn bc-btn-secondary bc-btn-large" onClick={() => scrollToSection('features')}>
                   {COPY.hero.secondaryCTA}
                 </button>
               </div>
            </div>
            
            <div className="bc-hero-media">
              <img src="/screens/bizcore-1.png" alt="BizCore Dashboard" className="bc-hero-image" />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bc-features">
        <div className="bc-container">
          <h2 className="bc-section-title">Everything you need to run your business</h2>
          <div className="bc-features-grid">
            {COPY.features.map((feature, i) => (
              <div key={i} className="bc-feature-card">
                <div className="bc-feature-icon">{feature.icon}</div>
                <h3 className="bc-feature-title">{feature.title}</h3>
                <p className="bc-feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      

      

      {/* Contact Form */}
      <section id="contact" className="bc-contact">
        <div className="bc-container">
          <div className="bc-contact-content">
            <div className="bc-contact-text">
              <h2>Ready to get started?</h2>
              <p>Start your free trial today. No credit card required.</p>
            </div>
            
            <form className="bc-contact-form" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Your name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
              <input
                type="email"
                placeholder="Email address"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
              <input
                type="text"
                placeholder="Business name"
                value={formData.company}
                onChange={(e) => setFormData({...formData, company: e.target.value})}
              />
              
              <button 
                type="submit" 
                className="bc-btn bc-btn-primary bc-btn-large"
                disabled={formStatus === "sending"}
              >
                {formStatus === "sending" ? "Setting up..." : "Start Free Trial"}
              </button>
              
              {formStatus === "success" && (
                <div className="bc-form-success">
                  ✅ Email client opened! Please send the email to receive your setup instructions.
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

             {/* Footer */}
       <footer className="bc-footer">
         <div className="bc-container">
           <div className="bc-footer-content">
             <div className="bc-footer-brand">
               <div className="bc-logo">
                 <div className="bc-logo-icon">
                   <img src="/screens/bizCoreLogo.svg" alt="BizCore Logo" width="24" height="24" />
                 </div>
                 <span className="bc-logo-text">BizCore</span>
               </div>
               <p>Modern POS & Business Dashboard</p>
             </div>
           </div>
           
           <div className="bc-footer-bottom">
             <p>&copy; 2025 BizCore · Ardon Garcia</p>
             <a href="mailto:dev@ardongarcia.space" className="bc-footer-contact">Contact</a>
           </div>
         </div>
       </footer>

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
