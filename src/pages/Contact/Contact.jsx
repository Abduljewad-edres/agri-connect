import { useState } from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>We'd love to hear from you. Get in touch with our team.</p>
          <div className="breadcrumb"><a href="/">Home</a> / <span>Contact</span></div>
        </div>
      </div>

      <div className="container section-sm contact-layout">
        {/* Info */}
        <div className="contact-info">
          <div className="card card-body">
            <h3>Get In Touch</h3>
            <p className="text-muted" style={{ marginBottom: '1.5rem', lineHeight: 1.7 }}>
              Have questions about buying, selling, or our platform? Our team is ready to help you.
            </p>
            <div className="contact-items">
              <div className="contact-item">
                <div className="contact-icon"><MapPin size={20} /></div>
                <div>
                  <strong>Office Address</strong>
                  <p>Ethiopia   oromia</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon"><Phone size={20} /></div>
                <div>
                  <strong>Phone</strong>
                  <p>+251 0000000000</p>
                  <p>+251 0000000000</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon"><Mail size={20} /></div>
                <div>
                  <strong>Email</strong>
                  <p>info@gmail.com</p>
                  <p>support@@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="contact-social">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="social-icon-btn">f</a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter" className="social-icon-btn">𝕏</a>
              <a href="https://t.me/agriconnect" target="_blank" rel="noreferrer" aria-label="Telegram" className="social-icon-btn"><Send size={16} /></a>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="map-placeholder card">
            <div className="map-inner">
              <MapPin size={32} color="var(--primary)" />
              <p>📍 Bole Road, Addis Ababa</p>
              <p className="text-sm text-muted">Google Map Placeholder</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="card card-body">
          <h3>Send a Message</h3>
          {sent ? (
            <div className="sent-success">
              <span style={{ fontSize: '3rem' }}>✅</span>
              <h3>Message Sent!</h3>
              <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
              <button className="btn btn-primary mt-2" onClick={() => setSent(false)}>Send Another</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
              <div className="form-row">
                <div className="form-group">
                  <label>Your Name *</label>
                  <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Abebe Girma" />
                </div>
                <div className="form-group">
                  <label>Email Address *</label>
                  <input type="email" required value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="abebe@example.com" />
                </div>
              </div>
              <div className="form-group">
                <label>Subject *</label>
                <input required value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} placeholder="How can we help?" />
              </div>
              <div className="form-group">
                <label>Message *</label>
                <textarea required rows={5} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} placeholder="Write your message here..." />
              </div>
              <button type="submit" className="btn btn-primary w-full" style={{ justifyContent: 'center' }}>
                <Send size={16} /> Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
