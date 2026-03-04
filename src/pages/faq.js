import { useState } from "react";
import Link from "next/link";
import SEO from "../components/SEO";
import styles from "../styles/FAQ.module.css";

const faqs = [
  {
    question: "Are there any fees or commissions to work with you?",
    answer:
      "Not at all! When you work with us, what we offer is exactly what you get — no hidden fees, no commissions, and we even cover the closing costs. You can think of it as the easiest sale you'll ever make. Once we take the property off your hands, the responsibility is ours and you walk away without the burden of the property and its payments.",
  },
  {
    question: "How are you different from a real estate agent?",
    answer:
      "Real estate agents list properties and hope that someone will buy them. The average time to sell a property in many markets right now is 6-12 months. As you know, you pay a commission as a % of the sales price when you work with a real estate agent. Often times it's 3-6% of the sales price (so if it's a $100,000 house, you'll pay between $3,000 – $6,000 in commissions to an agent). Agents provide a great service for those that can wait 6-12 months in many cases to sell and who have room to pay the commission on the sale. Our company actually buys houses. Since we're actually the ones buying the house from you, and we pay with all cash... we can make a decision to buy your house within a couple of days (sometimes the same day).",
  },
  {
    question: "How do you determine the price to offer on my house?",
    answer:
      "Our process is rather simple. We look at the location, what repairs are needed, condition, and values of comparable houses sold in the area recently. We take everything into consideration... and come up with a fair price that works for us and works for you too.",
  },
  {
    question: "What if I still have a loan on my house?",
    answer:
      "With mortgages ranging from 15 to 30 years, chances are your current loan isn't fully paid off when it comes time to sell. No worries! Our cash offer includes paying off your existing mortgage so that you can walk away with cash in your pocket!",
  },
  {
    question: "Are you listing my house on the MLS or buying it?",
    answer:
      "We are not real estate agents, so we won't be listing your home on the MLS. Instead, we are direct cash buyers. That means we purchase your property ourselves (or with our network of investors) — no repairs, no commissions, and no waiting for a buyer. You get a fair cash offer and can close on the date that works best for you. We can also help you list with our team of agents if that is something you would like to do.",
  },
  {
    question: "How quickly can you close?",
    answer:
      "We can close as fast as 30 days if needed. Unlike a traditional sale that requires bank financing (which can take 30-60 days and often falls through), we pay cash — so there's no waiting on lenders or appraisals. We close when you're ready.",
  },
  {
    question: "What types of properties do you buy?",
    answer:
      "We buy single-family homes, multi-family properties (duplexes, triplexes), condos, co-ops, townhouses, and even distressed or vacant properties. We purchase in any condition — whether your home needs cosmetic updates or major repairs, we're interested.",
  },
  {
    question: "Do I need to clean or make repairs before selling?",
    answer:
      "Absolutely not. We buy properties in as-is condition. Don't spend a single dollar on repairs, cleaning, or staging. Leave whatever you don't want behind — we'll handle the rest. This is one of the biggest advantages of working with us.",
  },
  {
    question: "Is my information kept confidential?",
    answer:
      "Yes, absolutely. All information you share with us is kept completely confidential. We never sell, share, or disclose your personal details to third parties. You can read our full Privacy Policy on our website for complete details.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.answer,
    },
  })),
};

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <>
      <SEO
        title="FAQ | Frequently Asked Questions About Selling Your House for Cash"
        description="Have questions about selling your house for cash? Find answers to our most frequently asked questions about the cash home buying process in Brooklyn, NY."
        keywords="cash home buying FAQ brooklyn, selling house fast questions, no commission home sale FAQ, how to sell house for cash brooklyn NY, real estate cash buyer questions"
        canonical="/faq"
        schema={faqSchema}
      />

      <div className="page-hero">
        <div className="container">
          <nav className="page-hero-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>›</span>
            <span aria-current="page">FAQ</span>
          </nav>
          <h1 className="page-hero-title">
            Frequently Asked <span>Questions</span>
          </h1>
          <div className="gold-divider" />
          <p
            style={{
              color: "var(--gray)",
              maxWidth: "560px",
              fontSize: "1.05rem",
            }}
          >
            Everything you need to know about selling your house to Tribe King
            Properties. Can't find your answer? Call us anytime.
          </p>
        </div>
      </div>

      <section className={`section ${styles.faqSection}`}>
        <div className="container">
          <div className={styles.faqLayout}>
            <div className={styles.faqList}>
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className={`${styles.faqItem} ${openIndex === i ? styles.open : ""}`}
                  itemScope
                  itemProp="mainEntity"
                  itemType="https://schema.org/Question"
                >
                  <button
                    className={styles.faqQuestion}
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    aria-expanded={openIndex === i}
                    aria-controls={`faq-answer-${i}`}
                    itemProp="name"
                  >
                    <span>{faq.question}</span>
                    <span className={styles.faqIcon} aria-hidden="true">
                      {openIndex === i ? "−" : "+"}
                    </span>
                  </button>
                  <div
                    id={`faq-answer-${i}`}
                    className={styles.faqAnswer}
                    itemScope
                    itemProp="acceptedAnswer"
                    itemType="https://schema.org/Answer"
                    role="region"
                  >
                    <p itemProp="text">{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Sidebar */}
            <div className={styles.faqSidebar}>
              <div className={styles.sideCard}>
                <h3>Still Have Questions?</h3>
                <p>
                  Our team is happy to answer any questions you may have about
                  the cash home buying process.
                </p>
                <a
                  href="tel:+19293089191"
                  className="btn-primary"
                  style={{
                    width: "100%",
                    justifyContent: "center",
                    marginTop: "20px",
                  }}
                >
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
                  <span>Call (929) 308-9191</span>
                </a>
                <a
                  href="mailto:contact@tribekingproperties.com"
                  className={styles.emailLink}
                >
                  contact@tribekingproperties.com
                </a>
              </div>

              <div className={styles.offerCard}>
                <div className={styles.offerCardImg}>
                  <img
                    src="https://images.unsplash.com/photo-1576941089067-2de3c901e126?w=400&q=80"
                    alt="House for sale in Brooklyn - get cash offer"
                    loading="lazy"
                  />
                </div>
                <div className={styles.offerCardBody}>
                  <h3>Ready to Get Started?</h3>
                  <p>Get your free, no-obligation cash offer in 24 hours.</p>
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
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
