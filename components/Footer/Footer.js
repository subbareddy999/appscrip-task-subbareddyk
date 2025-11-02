import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.mainFooter}>
        <div className={styles.column}>
          <h3 className={styles.title}>BE THE FIRST TO KNOW</h3>
          <p>Sign up for updates from metta muse.</p>
          <div className={styles.subscribe}>
            <input type="email" placeholder="Enter your e-mail..." />
            <button>SUBSCRIBE</button>
          </div>
        </div>
        <div className={styles.column}>
          <h3 className={styles.title}>CONTACT US</h3>
          <p>+44 221 133 5360</p>
          <p>customercare@mettamuse.com</p>
          <h3 className={styles.title} style={{ marginTop: '20px' }}>CURRENCY</h3>
          <p>&#x1F1FA;&#x1F1F8; &#x2022; USD</p>
          <p className={styles.disclaimer}>Transactions will be completed in Euros and a currency reference is available on hover.</p>
        </div>
        <div className={styles.columnLinks}>
          <h3 className={styles.title}>metta muse</h3>
          <ul>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/stories">Stories</Link></li>
            <li><Link href="/artisans">Artisans</Link></li>
            <li><Link href="/boutiques">Boutiques</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
            <li><Link href="/careers">EU Compliances Docs</Link></li>
          </ul>
        </div>
        <div className={styles.columnLinks}>
          <h3 className={styles.title}>QUICK LINKS</h3>
          <ul>
            <li><Link href="/">Orders & Shipping</Link></li>
            <li><Link href="/">Join/Login as a Seller</Link></li>
            <li><Link href="/">Payment & Pricing</Link></li>
            <li><Link href="/">Return & Refunds</Link></li>
            <li><Link href="/">FAQs</Link></li>
            <li><Link href="/">Privacy Policy</Link></li>
            <li><Link href="/">Terms & Conditions</Link></li>
          </ul>
        </div>
        <div className={styles.column}>
          <h3 className={styles.title}>FOLLOW US</h3>
          <div className={styles.socialIcons}>
            <span>[Insta]</span>
            <span>[Linked]</span>
          </div>
          <h3 className={styles.title} style={{ marginTop: '20px' }}>metta muse ACCEPTS</h3>
          <div className={styles.paymentIcons}>
            <span>[GPay]</span>
            <span>[MCard]</span>
            <span>[Paypal]</span>
            <span>[Amex]</span>
            <span>[ApplePay]</span>
            <span>[Opay]</span>
          </div>
        </div>
      </div>
      <div className={styles.copyright}>
        Copyright &copy; 2023 metta muse. All rights reserved.
      </div>
    </footer>
  );
}
