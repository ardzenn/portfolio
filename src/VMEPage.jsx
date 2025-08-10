import React, { useEffect } from "react";

export default function VMEPage(){
  useEffect(() => {
    document.title = "VME Portal — Field Operations Management";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.content = "VME Portal: Field operations portal with order booking, invoicing, collections, and performance reports. Offline-first workflow for mobile teams.";
  }, []);
  return (
    <div className="page">
      <header className="tl-nav">
        <div className="tl-brand"><span className="tl-logo">AG</span><span className="tl-sep">/</span><span className="tl-strap">VME Portal</span></div>
        <nav className="tl-links">
          <a className="chip" href="#">Back to Portfolio</a>
          <a className="chip" href="mailto:ardongadgarcia@gmail.com">Request a demo</a>
        </nav>
      </header>

      <section className="hero">
        <div>
                        <h1>VME Portal</h1>
              <p>From order booking to performance reports — a single portal for field and back-office teams.
                 Real-time chat, notifications, and analytics dashboard. Built with Node.js, Express, and MongoDB. Contact for full demo to see all features.</p>
          <div className="cta-row">
            <a className="btn" href="mailto:ardongadgarcia@gmail.com">Request a demo</a>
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
        <div className="gallery">
          <img src="/screens/vme-3.jpg" alt="VME screen 3" />
          <img src="/screens/vme-1.jpg" alt="VME screen 1" />
        </div>
      </section>

      <section id="contact" className="contact">
        <div>
          <h2>Contact</h2>
          <p>Tell me about your team and use-case. I’ll reply with a short plan and options.</p>
          <p><a href="mailto:ardongadgarcia@gmail.com">ardongadgarcia@gmail.com</a></p>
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
    </div>
  );
}
