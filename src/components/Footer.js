import Link from "next/link";
import Logo from "./Logo";
import styles from "../styles/Footer.module.css";
import { useRouter } from "next/router";

export default function Footer() {
  const router = useRouter();

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.topBar}>
        <div className="container">
          <div className={styles.topContent}>
            <div className={styles.tagline}>
              <span>Ready to sell?</span>
              <strong>Get your no-obligation cash offer today.</strong>
            </div>
            <Link href="/get-cash-offer" className="btn-primary">
              <span>Get Cash Offer Now</span>
            </Link>
          </div>
        </div>
      </div>

      <div className={styles.mainFooter}>
        <div className="container">
          <div className={styles.grid}>
            {/* Brand */}
            <div className={styles.brand}>
              {/* <Logo width={170} /> */}
              <div
                className="d-flex align-items-center ps-lg-3 ps-3"
                onClick={() => router.push("/contact-us")}
              >
                <img
                  src="/logo.png"
                  className="footer-logo cursor-pointer"
                  alt="trib-lking-propeerties logo"
                  style={{
                    position: "relative",
                  }}
                />
              </div>
              <p className={styles.brandDesc}>
                We buy houses fast for cash across Brooklyn and New York. No
                repairs, no commissions, no hassle — just a fair offer and a
                quick close.
              </p>
              <div className={styles.socialLinks}>
                <a
                  href="https://www.facebook.com/tribekingproperties"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/tribekingproperties"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className={styles.col}>
              <h3 className={styles.colTitle}>Quick Links</h3>
              <ul className={styles.colLinks}>
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/about">About Us</Link>
                </li>
                <li>
                  <Link href="/get-cash-offer">Get Cash Offer</Link>
                </li>
                <li>
                  <Link href="/faq">FAQ</Link>
                </li>
                <li>
                  <Link href="/contact">Contact Us</Link>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div className={styles.col}>
              <h3 className={styles.colTitle}>Legal</h3>
              <ul className={styles.colLinks}>
                <li>
                  <Link href="/privacy-policy">Privacy Policy</Link>
                </li>
                <li>
                  <Link href="/terms-and-conditions">Terms & Conditions</Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div className={styles.col}>
              <h3 className={styles.colTitle}>Contact Us</h3>
              <ul className={styles.contactList}>
                <li>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>
                    947 Coney Island Ave, 2nd Floor
                    <br />
                    Brooklyn, NY 11230
                  </span>
                </li>
                <li>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6.12 6.12l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <a href="tel:+19293089191">+1 (929) 308-9191</a>
                </li>
                <li>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  <a href="mailto:contact@tribekingproperties.com">
                    contact@tribekingproperties.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className="container">
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Tribe King Properties. All rights
            reserved. | We Buy Houses in Brooklyn, New York
          </p>
        </div>
      </div>
    </footer>
  );
}
