import Link from 'next/link';
import Image from 'next/image';
import ProfileLinks from '@/components/profile/ProfileLinks';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer} id="contact">
      <div className={`container ${styles.footerContainer}`}>
        <div className={styles.footerColumn}>
          <h3 className={styles.footerTitle}>WORKING HOURS</h3>
          <ul className={styles.hoursList}>
            <li><span>Mon - Fri:</span> 8:00 AM - 6:00 PM</li>
            <li><span>Sat:</span> 9:00 AM - 3:00 PM</li>
            <li><span>Sun:</span> Closed / Emergency Only</li>
          </ul>
        </div>
        
        <div className={styles.footerColumn}>
          <h3 className={styles.footerTitle}>QUICK LINKS</h3>
          <ul className={styles.footerLinks}>
            <li><Link href="/">Home</Link></li>
            <li><Link href="#services">Services</Link></li>
            <li><Link href="#about">About Us</Link></li>
            <li><Link href="#blog">Our Blog</Link></li>
            <li><Link href="#contact">Contact Us</Link></li>
            <li><Link href="#faq">FAQs</Link></li>
          </ul>
        </div>
        
        <div className={styles.footerColumn}>
          <h3 className={styles.footerTitle}>CONTACT US</h3>
          <p className={styles.contactItem}>📞 +91 6295 404001</p>
          <p className={styles.contactItem}>💬 <a href="https://wa.me/916295404001?text=Hello+Sarkar+Plumbing" target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>WhatsApp Us</a></p>
          <p className={styles.contactItem}>📍 <a href="https://maps.google.com/?q=Malda,West+Bengal" target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>Malda, West Bengal, India</a></p>
          <p className={styles.contactItem}>✉️ info@sarkarplumbing.com</p>
          <ProfileLinks />
        </div>

        <div className={styles.footerColumn}>
          <h3 className={styles.footerTitle}>SERVICE AREAS</h3>
          <ul className={styles.footerLinks} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
            <li>Malda</li>
            <li>English Bazar</li>
            <li>Old Malda</li>
            <li>Gazole</li>
            <li>Kaliachak</li>
            <li>Habibpur</li>
            <li>Chanchal</li>
            <li>Ratua</li>
          </ul>
        </div>
      </div>
      
      <div className={`container ${styles.footerBottom}`}>
        <Link href="/" className={styles.footerLogo}>
          <Image src="/logo.png" alt="Sarkar Plumbing Logo" width={32} height={32} />
          <span>Sarkar Plumbing</span>
        </Link>
        <div className={styles.copyright}>
          <p>&copy; {new Date().getFullYear()} Sarkar Plumbing. All Right Reserved | Privacy Policy | Terms Of Condition</p>
          <p style={{ marginTop: '0.5rem' }}>Developed & Maintained by <a href="https://gwayagency.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary-blue)', fontWeight: '600' }}>G Way Agency</a> · <Link href="/website-credit" style={{ textDecoration: 'underline' }}>About this website</Link></p>
        </div>
      </div>
    </footer>
  );
}
