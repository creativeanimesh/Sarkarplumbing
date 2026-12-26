'use client';

import { MapPin, Phone } from 'lucide-react';
import ProfileLinks from '@/components/profile/ProfileLinks';
import styles from './ContactMap.module.css';

// The request opens in WhatsApp, ready for the customer to send.
function sendOnWhatsApp(event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const text = `Hello Sarkar Plumbing Works, I would like a quote.\nName: ${data.get('name')}\nPhone: ${data.get('phone')}\nService: ${data.get('service')}\n\n${data.get('details')}`;
  const url = `https://wa.me/916295404001?text=${encodeURIComponent(text)}`;
  const tab = window.open(url, '_blank');
  if (tab) tab.opener = null;
  else window.location.href = url;
}

export default function ContactMap() {
  return (
    <section className={styles.contactSection} id="contact-form">
      <div className={`container ${styles.contactContainer}`}>
        <div className={styles.formWrap}>
          <div className="badge" style={{ display: 'inline-block', marginBottom: '1rem', padding: '0.25rem 0.75rem', border: '1px solid #ccc', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold' }}>
            GET IN TOUCH
          </div>
          <h2 className={styles.contactTitle}>Request A Free Quote</h2>
          <p className={styles.contactSubtitle}>Fill in the form and it opens in WhatsApp, ready to send.</p>
          
          <form className={styles.contactForm} onSubmit={sendOnWhatsApp}>
            <div className={styles.inputGroup}>
              <input type="text" name="name" aria-label="Your name" autoComplete="name" placeholder="Your Name" required />
            </div>
            <div className={styles.inputGroup}>
              <input type="tel" name="phone" aria-label="Phone number" autoComplete="tel" placeholder="Phone Number" required />
            </div>
            <div className={styles.inputGroup}>
              <select name="service" aria-label="Service" defaultValue="" required>
                <option value="" disabled>Select Service</option>
                <option value="Bathroom Plumbing">Bathroom Plumbing</option>
                <option value="Kitchen Plumbing">Kitchen Plumbing</option>
                <option value="Drainage & Piping">Drainage & Piping</option>
                <option value="Water Pump Installation">Water Pump Installation</option>
                <option value="Emergency Service">Emergency Service</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className={styles.inputGroup}>
              <textarea name="details" aria-label="Your plumbing issue" placeholder="Tell us about your plumbing issue..." rows="4" required></textarea>
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%' }}>Send on WhatsApp</button>
          </form>
          <div style={{ marginTop: '1.5rem' }}>
            <ProfileLinks />
          </div>
        </div>

        <div className={styles.mapWrap}>
          <div className={styles.contactInfoCards}>
            <div className={styles.infoCard}>
              <MapPin className={styles.infoIcon} />
              <div>
                <strong>Location</strong>
                <p>Malda, West Bengal, India</p>
              </div>
            </div>
            <div className={styles.infoCard}>
              <Phone className={styles.infoIcon} />
              <div>
                <strong>Phone</strong>
                <p><a href="tel:+916295404001">+91 62954 04001</a></p>
              </div>
            </div>
          </div>
          <div className={styles.mapContainer}>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115681.29592731265!2d88.06990105000001!3d25.000216700000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39faf6d9e07fb6a1%3A0xc3b8a3e74a6a5700!2sMalda%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1716301234567!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Sarkar Plumbing Service Area Map"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
