import { useState } from "react";
import Link from "next/link";
import SEO from "../components/SEO";
import styles from "../styles/Contact.module.css";
import emailjs from "@emailjs/browser";
const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Tribe King Properties | Cash Home Buyers USA",
  url: "https://www.tribekingproperties.com/contact",
  mainEntity: {
    "@type": "RealEstateAgent",
    name: "Tribe King Properties",
    telephone: "+19293089191",
    email: "contact@tribekingproperties.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "947 Coney Island Ave, 2nd Floor",
      addressLocality: "Brooklyn",
      addressRegion: "NY",
      postalCode: "11230",
      addressCountry: "US",
    },
  },
};

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    smsMarketing: false,
    smsCustomerCare: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((p) => ({ ...p, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_CONTACT_TEMPLATE_ID,
        {
          from_name: form.name || "Not provided",
          from_email: form.email || "Not provided",
          from_phone: form.phone || "Not provided",
          subject: form.subject || "General Inquiry",
          message: form.message || "No message provided",
          sms_marketing: form.smsMarketing ? "Yes" : "No",
          sms_customer_care: form.smsCustomerCare ? "Yes" : "No",
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
      );
      setSubmitted(true);
    } catch (error) {
      console.error("Email error:", error);
      alert("Something went wrong. Please call us at +1 (929) 308-9191.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <SEO
        title="Contact Us | Tribe King Properties — We Buy Houses USA"
        description="Contact Tribe King Properties — cash home buyers across the USA. Call, email, or fill out our form. We respond within 24 hours."
        keywords="contact tribe king properties, cash home buyer USA contact, sell house fast contact, real estate investors nationwide contact"
        canonical="/contact"
        schema={contactSchema}
      />

      <div className="page-hero">
        <div className="container">
          <nav className="page-hero-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>›</span>
            <span aria-current="page">Contact Us</span>
          </nav>
          <h1 className="page-hero-title">
            Get In <span>Touch</span>
          </h1>
          <div className="gold-divider" />
          <p
            style={{
              color: "var(--gray)",
              maxWidth: "560px",
              fontSize: "1.05rem",
            }}
          >
            Ready to sell or just have questions? We'd love to hear from you.
            Our team responds within 24 hours.
          </p>
        </div>
      </div>

      <section className={`section ${styles.contactSection}`}>
        <div className="container">
          <div className={styles.contactGrid}>
            <div className={styles.infoCol}>
              <div className="section-label">We're Here For You</div>
              <h2 className="section-title" style={{ fontSize: "2rem" }}>
                Let's Talk About
                <br />
                Your Property
              </h2>
              <div className="gold-divider" />

              <div className={styles.contactCards}>
                <a href="tel:+19293089191" className={styles.contactCard}>
                  <div className={styles.contactCardIcon}>
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6.12 6.12l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <strong>Phone</strong>
                    <span>+1 (929) 308-9191</span>
                  </div>
                </a>
                <a
                  href="mailto:contact@tribekingproperties.com"
                  className={styles.contactCard}
                >
                  <div className={styles.contactCardIcon}>
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div>
                    <strong>Email</strong>
                    <span>contact@tribekingproperties.com</span>
                  </div>
                </a>
                <div className={styles.contactCard}>
                  <div className={styles.contactCardIcon}>
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <strong>Office Address</strong>
                    <span>
                      947 Coney Island Ave, 2nd Floor
                      <br />
                      Brooklyn, NY 11230
                    </span>
                  </div>
                </div>
                <div className={styles.contactCard}>
                  <div className={styles.contactCardIcon}>
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <div>
                    <strong>Business Hours</strong>
                    <span>
                      Monday – Friday: 9am – 6pm
                      <br />
                      Saturday: 10am – 4pm
                    </span>
                  </div>
                </div>
              </div>

              <div className={styles.mapEmbed}>
                <iframe
                  title="Tribe King Properties Office Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3026.5!2d-73.9604!3d40.6301!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s947+Coney+Island+Ave%2C+Brooklyn%2C+NY+11230!5e0!3m2!1sen!2sus!4v1"
                  width="100%"
                  height="220"
                  style={{ border: 0, display: "block" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Form */}
            <div className={styles.formCol}>
              {submitted ? (
                <div className={styles.successCard}>
                  <div className={styles.successIcon}>✓</div>
                  <h2>Message Sent!</h2>
                  <p>
                    Thank you for reaching out. We'll get back to you within 24
                    hours.
                  </p>
                  <p>
                    For urgent matters, please call us at{" "}
                    <a href="tel:+19293089191">+1 (929) 308-9191</a>.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className={styles.form}
                  aria-label="Contact form"
                >
                  <h2 className={styles.formTitle}>Send Us a Message</h2>
                  <div className={styles.formRow}>
                    <div className="form-group">
                      <label className="form-label" htmlFor="c-name">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="c-name"
                        name="name"
                        className="form-input"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Smith"
                        autoComplete="name"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="c-phone">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="c-phone"
                        name="phone"
                        className="form-input"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+1 (929) 000-0000"
                        autoComplete="tel"
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="c-email">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="c-email"
                      name="email"
                      className="form-input"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@email.com"
                      autoComplete="email"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="c-subject">
                      Subject
                    </label>
                    <select
                      id="c-subject"
                      name="subject"
                      className="form-input"
                      value={form.subject}
                      onChange={handleChange}
                    >
                      <option value="">Select a topic</option>
                      <option>I want to sell my house</option>
                      <option>I have a question about the process</option>
                      <option>I want to discuss an offer</option>
                      <option>General inquiry</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="c-message">
                      Message
                    </label>
                    <textarea
                      id="c-message"
                      name="message"
                      className="form-input"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your property or how we can help..."
                      rows={5}
                    />
                  </div>

                  {/* SMS Consent Checkboxes */}
                  <div className={styles.checkboxGroup}>
                    <label className={styles.checkboxLabel}>
                      <input
                        type="checkbox"
                        name="smsMarketing"
                        checked={form.smsMarketing}
                        onChange={handleChange}
                        className={styles.checkbox}
                      />
                      <span>
                        I consent to receive Marketing SMS messages from Tribe
                        King Properties. I understand that I can opt out at any
                        time.
                      </span>
                    </label>
                    <label className={styles.checkboxLabel}>
                      <input
                        type="checkbox"
                        name="smsCustomerCare"
                        checked={form.smsCustomerCare}
                        onChange={handleChange}
                        className={styles.checkbox}
                      />
                      <span>
                        I consent to receive Customer Care and Informational SMS
                        messages from Tribe King Properties. I understand that I
                        can opt out at any time.
                      </span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className={`btn-primary ${styles.submitBtn}`}
                    disabled={loading}
                  >
                    <span>{loading ? "Sending..." : "Send Message"}</span>
                    {!loading && (
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                      >
                        <path
                          d="M1 7h12M8 2l5 5-5 5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </button>

                  <p className={styles.formNote}>
                    By submitting, you agree to our{" "}
                    <Link href="/privacy-policy">Privacy Policy</Link> and{" "}
                    <Link href="/terms-and-conditions">Terms & Conditions</Link>
                    . We never sell your information.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
