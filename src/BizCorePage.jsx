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

  // Smooth scroll for navigation
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  // Form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus("sending");
    
    // Send email using mailto link
    const subject = "BizCore Demo Request";
    const body = `Name: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company}\n\nI'm interested in trying BizCore. Please send me setup instructions.`;
    const mailtoLink = `mailto:ardongadgarcia@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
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

  return (
    <div className="bizcore-page">
      {/* Header */}
      <header className="bc-header">
        <div className="bc-container">
          <div className="bc-nav">
            <div className="bc-logo" title="BizCore">
              <div className="bc-logo-icon">
                <img src="/screens/bizCoreLogo.svg" alt="BizCore Logo" width="32" height="32" />
              </div>
              <span className="bc-logo-text">BizCore</span>
            </div>
            
                         <nav className="bc-nav-links">
               <button onClick={() => window.location.hash = ''}>← Back to Portfolio</button>
               <button onClick={() => scrollToSection('features')}>Features</button>
               <button onClick={() => scrollToSection('contact')}>Contact</button>
             </nav>
          </div>
        </div>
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
             <a href="mailto:ardongadgarcia@gmail.com" className="bc-footer-contact">Contact</a>
           </div>
         </div>
       </footer>
    </div>
  );
}
