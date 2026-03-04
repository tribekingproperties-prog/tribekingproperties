import Link from "next/link";
import SEO from "../components/SEO";
import styles from "../styles/Legal.module.css";

export default function PrivacyPolicy() {
  return (
    <>
      <SEO
        title="Privacy Policy | Tribe King Properties"
        description="Read the Privacy Policy for Tribe King Properties. Learn how we collect, use, and protect your personal information."
        canonical="/privacy-policy"
        noIndex={false}
      />

      <div className="page-hero">
        <div className="container">
          <nav className="page-hero-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>›</span>
            <span aria-current="page">Privacy Policy</span>
          </nav>
          <h1 className="page-hero-title">
            Privacy <span>Policy</span>
          </h1>
          <div className="gold-divider" />
          <p style={{ color: "var(--gray)", fontSize: "0.95rem" }}>
            Last Updated: January 1, 2025
          </p>
        </div>
      </div>

      <section className={`section ${styles.legalSection}`}>
        <div className="container">
          <div className={styles.legalLayout}>
            <article className={styles.legalContent}>
              <p className={styles.intro}>
                Welcome to Tribe King Properties, where we respect your privacy
                and are committed to protecting your personal information. This
                Privacy Policy outlines how we collect, use, disclose, and
                safeguard your information when you visit our website at
                tribekingproperties.com, interact with our ads, or engage with
                us for business purposes.
              </p>

              <h2>Information We Collect</h2>
              <p>
                We collect personal information you voluntarily provide through
                our website, lead forms, and ads. This may include:
              </p>
              <ul>
                <li>
                  <strong>Contact Information:</strong> Name, phone number,
                  email address
                </li>
                <li>
                  <strong>Business/Property Details:</strong> Relevant to the
                  service you're inquiring about
                </li>
                <li>
                  <strong>Behavioral Data:</strong> Interactions with our site,
                  Meta ads, and digital platforms
                </li>
              </ul>
              <p>
                We also use cookies and similar tracking technologies to collect
                information for advertising purposes, including:
              </p>
              <ul>
                <li>
                  <strong>Cookies &amp; Pixels:</strong> Used for
                  personalization, analytics, and retargeting ads on platforms
                  like Meta and Google
                </li>
              </ul>

              <h2>How We Use Your Information</h2>
              <p>Your information is used solely to:</p>
              <ul>
                <li>
                  Contact you regarding your inquiry or interest in our services
                </li>
                <li>
                  Provide relevant offers, solutions, or business opportunities
                </li>
                <li>
                  Serve personalized ads across Meta, Google, and other
                  platforms
                </li>
                <li>
                  Retarget ads based on your previous website or ad interactions
                </li>
              </ul>

              <h2>Sharing of Information</h2>
              <p>
                We do not sell your data. We may share it in the following ways:
              </p>
              <ul>
                <li>
                  <strong>Trusted Vendors:</strong> Platforms like Meta and
                  Google may use cookies/device data to show you relevant ads
                </li>
                <li>
                  <strong>Legal Compliance:</strong> If required by law, we may
                  disclose information to comply with legal obligations
                </li>
              </ul>

              <h2>Data Security</h2>
              <p>
                We take your privacy seriously. All data is stored securely and
                only accessible by authorized personnel. We regularly review our
                security practices to protect against unauthorized access.
              </p>
              <p>
                We do not share mobile contact information with third parties or
                affiliates for marketing or promotional purposes. Information
                may be shared with subcontractors in support services, such as
                customer service. All other categories exclude text messaging
                originator opt-in data and consent; this information will not be
                shared with any third parties.
              </p>

              <h2>Your Rights</h2>
              <p>You have the right to:</p>
              <ul>
                <li>Access the personal information we hold about you</li>
                <li>Correct inaccurate or outdated data</li>
                <li>Delete your data upon request</li>
                <li>
                  Opt out of targeted advertising via Meta, Google, or industry
                  opt-out tools
                </li>
                <li>
                  Withdraw consent (if applicable under GDPR or similar laws)
                </li>
              </ul>
              <p>To exercise your rights, contact us at:</p>
              <div className={styles.contactBlock}>
                <p>
                  <strong>Tribe King Properties</strong>
                </p>
                <p>
                  947 Coney Island Ave, 2nd Floor
                  <br />
                  Brooklyn, NY 11230
                </p>
                <p>
                  Phone: <a href="tel:+19293089191">+1 (929) 308-9191</a>
                </p>
                <p>
                  Email:{" "}
                  <a href="mailto:contact@tribekingproperties.com">
                    contact@tribekingproperties.com
                  </a>
                </p>
              </div>

              <h2>Data Retention</h2>
              <p>
                We retain personal data only as long as necessary for business
                purposes or to comply with legal requirements.
              </p>

              <h2>Cookies and Tracking</h2>
              <p>
                Our site uses cookies and tracking pixels. You may adjust your
                browser or ad settings to limit data collection, but this may
                impact site functionality.
              </p>

              <h2>Children's Privacy</h2>
              <p>
                Our services are not intended for children under 13. We do not
                knowingly collect data from minors.
              </p>

              <h2>Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy periodically. The effective
                date will always be posted at the top of this document.
              </p>

              <h2>Contact Us</h2>
              <p>If you have questions about this policy, reach out to:</p>
              <div className={styles.contactBlock}>
                <p>
                  <strong>Tribe King Properties</strong>
                </p>
                <p>
                  947 Coney Island Ave, 2nd Floor
                  <br />
                  Brooklyn, NY 11230
                </p>
                <p>
                  Phone: <a href="tel:+19293089191">+1 (929) 308-9191</a>
                </p>
                <p>
                  Email:{" "}
                  <a href="mailto:contact@tribekingproperties.com">
                    contact@tribekingproperties.com
                  </a>
                </p>
                <p>
                  Website:{" "}
                  <a href="https://www.tribekingproperties.com">
                    www.tribekingproperties.com
                  </a>
                </p>
              </div>

              <p
                style={{
                  marginTop: "24px",
                  fontStyle: "italic",
                  fontSize: "0.9rem",
                }}
              >
                By using our website or interacting with our ads, you consent to
                this Privacy Policy and its terms.
              </p>
            </article>

            <aside className={styles.legalSidebar}>
              <div className={styles.sideNav}>
                <h3>On This Page</h3>
                <ul>
                  {[
                    "Information We Collect",
                    "How We Use It",
                    "Sharing of Information",
                    "Data Security",
                    "Your Rights",
                    "Data Retention",
                    "Cookies and Tracking",
                    "Contact Us",
                  ].map((s) => (
                    <li key={s}>
                      <span>→</span> {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={styles.sideCta}>
                <h3>Ready to Sell?</h3>
                <p>Get your free cash offer with no obligation.</p>
                <Link
                  href="/get-cash-offer"
                  className="btn-primary"
                  style={{
                    width: "100%",
                    justifyContent: "center",
                    marginTop: "16px",
                  }}
                >
                  <span>Get Cash Offer</span>
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
