import React, { useState } from 'react';
import siteData from './siteData.js';

const Plans = ({ onContactClick }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeFAQ, setActiveFAQ] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    budgetComfort: '',
    deadline: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState('');

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');
    
    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For now, fallback to mailto
      const subject = encodeURIComponent(`Project Inquiry from ${formData.name}`);
      const body = encodeURIComponent(`
Name: ${formData.name}
Email: ${formData.email}
Project Type: ${formData.projectType}
Budget Comfort: ${formData.budgetComfort}
Deadline: ${formData.deadline}

Message:
${formData.message}
      `);
      
      window.location.href = `mailto:${siteData.brand.email}?subject=${subject}&body=${body}`;
      
      setFormStatus('success');
      setFormData({
        name: '',
        email: '',
        projectType: '',
        budgetComfort: '',
        deadline: '',
        message: ''
      });
      setIsModalOpen(false);
    } catch (error) {
      setFormStatus('error');
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => {
    setIsModalOpen(false);
    setFormStatus('');
  };

  const toggleFAQ = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  return (
    <section id="plans" className="plans-section">
      <div className="plans-content">
        {/* Header */}
        <div className="plans-header">
          <div className="section-overline">{siteData.plans.overline}</div>
          <h2 className="section-title">{siteData.plans.title}</h2>
          <p className="section-subtitle">{siteData.plans.subtitle}</p>
          <div className="plans-badge">{siteData.plans.note}</div>
        </div>

        {/* Plan Cards */}
        <div className="plans-grid">
          {siteData.plans.plans.map((plan, index) => (
            <div key={index} className="plan-card">
              <h3 className="plan-name">{plan.name}</h3>
              <p className="plan-best-for">{plan.bestFor}</p>
              
              <ul className="plan-features">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="plan-feature">
                    <span className="feature-icon">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <div className="plan-timeline">
                <span className="timeline-icon">⏱</span>
                <span>Typical timeline: {plan.timeline}</span>
              </div>
              
              <div className="plan-ctas">
                <button 
                  className="btn-primary"
                  onClick={openModal}
                >
                  {plan.cta}
                </button>
                <button 
                  className="btn-secondary"
                  onClick={openModal}
                >
                  {plan.ctaSecondary}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Reassurance Bar */}
        <div className="reassurance-bar">
          {siteData.plans.reassurance.map((item, index) => (
            <div key={index} className="reassurance-item">
              <span className="reassurance-icon">✓</span>
              <span>{item}</span>
            </div>
          ))}
        </div>

        {/* Process Timeline */}
        <div className="process-section">
          <h3 className="process-title">Our Process</h3>
          <div className="process-timeline">
            {siteData.plans.process.map((step, index) => (
              <div key={index} className="process-step">
                <div className="step-number">{index + 1}</div>
                <h4 className="step-title">{step.step}</h4>
                <p className="step-description">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="faq-section">
          <h3 className="faq-title">Frequently Asked Questions</h3>
          <div className="faq-list">
            {siteData.plans.faqs.map((faq, index) => (
              <div key={index} className="faq-item">
                <button
                  className={`faq-question ${activeFAQ === index ? 'active' : ''}`}
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={activeFAQ === index}
                >
                  {faq.question}
                  <span className="faq-icon">
                    {activeFAQ === index ? '−' : '+'}
                  </span>
                </button>
                {activeFAQ === index && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Lead Capture CTA */}
        <div className="lead-capture">
          <h3>Ready to Get Started?</h3>
          <p>Let's discuss your project and create a custom plan that fits your needs.</p>
          <div className="lead-ctas">
            <button className="btn-primary large" onClick={openModal}>
              Request a Free Quote
            </button>
            <div className="secondary-links">
              <a 
                href={`mailto:${siteData.brand.email}?subject=Project%20Inquiry`}
                className="link-secondary"
              >
                Email us directly
              </a>
              <span className="separator">•</span>
              <a 
                href="https://wa.me/639000000000?text=Hi%2C%20I%27d%20like%20a%20website%20quote"
                className="link-secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            
            <div className="modal-header">
              <h3>Get Your Custom Quote</h3>
              <p>Tell us about your project and we'll provide a tailored solution.</p>
            </div>

            <form onSubmit={handleFormSubmit} className="quote-form">
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="projectType">Project Type *</label>
                <select
                  id="projectType"
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select project type</option>
                  <option value="Starter Website">Starter Website</option>
                  <option value="Business Website">Business Website</option>
                  <option value="Monthly Care">Monthly Care</option>
                  <option value="eCommerce & SaaS">eCommerce & SaaS</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="budgetComfort">Budget Comfort</label>
                <select
                  id="budgetComfort"
                  name="budgetComfort"
                  value={formData.budgetComfort}
                  onChange={handleInputChange}
                >
                  <option value="">Select budget range</option>
                  <option value="Under ₱30k">Under ₱30k</option>
                  <option value="₱30k–₱80k">₱30k–₱80k</option>
                  <option value="₱80k+">₱80k+</option>
                  <option value="Not sure">Not sure</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="deadline">Timeline/Deadline</label>
                <input
                  type="text"
                  id="deadline"
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleInputChange}
                  placeholder="e.g., ASAP, 2 weeks, flexible"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Project Details</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="Tell us about your project, goals, and any specific requirements..."
                />
              </div>

              <div className="form-actions">
                <button 
                  type="submit" 
                  className="btn-primary"
                  disabled={formStatus === 'sending'}
                >
                  {formStatus === 'sending' ? 'Sending...' : 'Send Request'}
                </button>
                
                {formStatus === 'success' && (
                  <p className="form-success">Thank you! We'll get back to you within 24 hours.</p>
                )}
                
                {formStatus === 'error' && (
                  <p className="form-error">Something went wrong. Please try again or email us directly.</p>
                )}
              </div>

              <p className="form-note">No spam. We reply within 24 hours.</p>
            </form>
          </div>
        </div>
      )}

      {/* Sticky Mobile CTA */}
      <div className="sticky-cta">
        <button className="btn-primary" onClick={openModal}>
          Request a Free Quote
        </button>
      </div>
    </section>
  );
};

export default Plans;
