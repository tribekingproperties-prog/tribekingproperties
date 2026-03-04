import { useState } from "react";
import Link from "next/link";
import SEO from "../components/SEO";
import styles from "../styles/GetCashOffer.module.css";

const offerSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Cash Home Buying Service - Tribe King Properties",
  url: "https://www.tribekingproperties.com/get-cash-offer",
  provider: {
    "@type": "RealEstateAgent",
    name: "Tribe King Properties",
    telephone: "+19293089191",
    areaServed: { "@type": "Country", name: "United States" },
  },
  serviceType: "Cash Home Purchase",
  description:
    "Get a fast, fair cash offer on your home anywhere in the USA with no fees, no commissions, and no repairs needed.",
};

const situations = [
  { icon: "🏚️", label: "Pre-Foreclosure" },
  { icon: "⚖️", label: "Divorce" },
  { icon: "🔑", label: "Tired Landlord" },
  { icon: "💸", label: "Behind on Payments" },
  { icon: "🏠", label: "Inherited Property" },
  { icon: "📦", label: "Relocating" },
  { icon: "🔨", label: "Needs Major Repairs" },
  { icon: "📋", label: "Probate" },
  { icon: "🏦", label: "Tax Liens" },
  { icon: "💼", label: "Job Loss" },
  { icon: "👨‍👩‍👧", label: "Family Emergency" },
  { icon: "🌀", label: "Storm / Flood Damage" },
];

const propertyTypes = [
  {
    img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=700&q=80",
    alt: "Outdated home needing repairs",
    side: "left",
    title: "Outdated Homes",
    desc: "That need costly repairs and renovations to sell on the market.",
  },
  {
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=700&q=80",
    alt: "Severely damaged home",
    side: "right",
    title: "Homes That Were Severely Damaged",
    desc: "By natural or other disasters, such as fire, hurricane, flooding and storm.",
  },
  {
    img: "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?w=700&q=80",
    alt: "Home with troublesome tenants",
    side: "left",
    title: "Homes With Troublesome Tenants",
    desc: "Squatters or sometimes even family.",
  },
  {
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=700&q=80",
    alt: "Home with financial burden",
    side: "right",
    title: "Homes That Have Become a Financial Burden",
    desc: "Through delinquent mortgage payments or property taxes.",
  },
  {
    img: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=700&q=80",
    alt: "Inherited home",
    side: "left",
    title: "Inherited Homes",
    desc: "That need to be sold fast.",
  },
];

const whyUsItems = [
  "Pay ZERO Realtor Commissions or Fees.",
  "We pay ALL your Closing Costs.",
  "Receive an Offer in as little as 1 Day!",
  "No need to clean or repair anything.",
  "Close fast — on your schedule!",
  "Make more on your property with us!",
];

const steps = [
  {
    num: "01",
    title: "REQUEST YOUR OFFER",
    desc: "Get your offer quickly online or by phone, with no need for prep work or showings. Just share the key features and upgrades of your home — it takes just a few minutes.",
  },
  {
    num: "02",
    title: "RECEIVE YOUR OFFER",
    desc: "Uncover the true value of your home and receive a competitive cash offer within 24 hours! We're dedicated to providing you with the best possible deal, ensuring you get top dollar for your property without any delays.",
  },
  {
    num: "03",
    title: "GET PAID",
    desc: "With flexible closing timelines, we guarantee a hassle-free closing date that works with your schedule, allowing you to receive your payment in as little as 30 days!",
  },
];

export default function GetCashOffer() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    propertyType: "",
    condition: "",
    timeline: "",
    situation: "",
    message: "",
    smsMarketing: false,
    smsCustomerCare: false,
  });

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <>
      <SEO
        title="Get a Cash Offer | Sell Your House Fast Anywhere in the USA"
        description="Get a fast, fair cash offer on your home anywhere in the USA. No repairs, no fees, no commissions. Fill out our short form and we'll contact you within 24 hours."
        keywords="get cash offer for house USA, sell house fast cash nationwide, cash home buyers USA, sell my house as-is anywhere, no commission home sale, fast home sale anywhere in USA"
        canonical="/get-cash-offer"
        schema={offerSchema}
      />

      {/* HERO */}
      <section className={styles.heroSection}>
        <div className={styles.heroOverlay}>
          <div className="container">
            <div className={styles.heroContent}>
              <h1 className={styles.heroTitle} style={{ marginTop: "60px" }}>
                Get Cash Offer
              </h1>
              <p className={styles.heroSubtitle}>
                Need your property to sell fast?
              </p>
              <p className={styles.heroDesc}>
                Our carefully designed process guarantees a fast, convenient,
                and effortless experience while ensuring you get the maximum
                value for your home. Take advantage of our FREE, no-obligation
                consultation to explore how we can help you unlock the full
                potential value of your property. With our dedicated team by
                your side, you can feel confident that you're getting the best
                possible offer for your home, without any compromises.
              </p>
              <Link
                href="#offer-form"
                className={`btn-primary ${styles.heroCta}`}
              >
                <span>Get Cash Offer</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M1 7h12M8 2l5 5-5 5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WE BUY ANY CONDITION */}
      <section className={`section ${styles.conditionsSection}`}>
        <div className="container">
          <div className={styles.conditionsHeader}>
            <div className="section-label">Any Condition</div>
            <h2 className="section-title">
              We Purchase Homes in Any Condition,
              <br />
              Regardless of the Situation
            </h2>
            <p className="section-desc">
              Our process is tailored to be fast, convenient, and effortless for
              you. Here are some common issues we can assist you with:
            </p>
          </div>

          <div className={styles.propertiesList}>
            {propertyTypes.map((prop, i) => (
              <div
                key={i}
                className={`${styles.propRow} ${prop.side === "right" ? styles.propRowReverse : ""}`}
              >
                <div className={styles.propImage}>
                  <img src={prop.img} alt={prop.alt} loading="lazy" />
                </div>
                <div className={styles.propText}>
                  <h3 className={styles.propTitle}>{prop.title}</h3>
                  <p className={styles.propDesc}>{prop.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SITUATIONS GRID */}
      <section className={`section ${styles.situationsSection}`}>
        <div className="container">
          <div className={styles.situationsHeader}>
            <div className="section-label">We Can Help</div>
            <h2 className="section-title">
              Solutions For Almost Any Circumstance
            </h2>
          </div>
          <div className={styles.situationsGrid}>
            {situations.map((item, i) => (
              <div key={i} className={styles.situationCard}>
                <span className={styles.situationIcon}>{item.icon}</span>
                <p className={styles.situationLabel}>{item.label}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "48px" }}>
            <Link href="#offer-form" className="btn-primary">
              <span>Get Cash Offer</span>
            </Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className={styles.howItWorksSection}>
        <div className={styles.howItWorksOverlay}>
          <div className="container">
            <div className={styles.howHeader}>
              <h2 className={styles.howTitle}>HOW IT WORKS</h2>
              <p className={styles.howSubtitle}>
                3 Step Process in Selling Your Property Quick and Easy
              </p>
            </div>
            <div className={styles.stepsRow}>
              {steps.map((step, i) => (
                <div key={i} className={styles.stepCard}>
                  <div className={styles.stepNum}>{step.num}</div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              ))}
            </div>
            <div style={{ textAlign: "center", marginTop: "40px" }}>
              <Link href="#offer-form" className="btn-primary">
                <span>Get Cash Offer</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className={`section ${styles.whySection}`}>
        <div className={styles.whyBg}>
          <img
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1600&q=80"
            alt="Beautiful home - why choose Tribe King Properties"
            className={styles.whyBgImg}
            loading="lazy"
          />
          <div className={styles.whyBgOverlay} />
        </div>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className={styles.whyContent}>
            <div className="section-label">The Smart Choice</div>
            <h2 className={styles.whySectionTitle}>Why Choose Us</h2>
            <div className={styles.whyCard}>
              <h3 className={styles.whyCardTitle}>
                Selling Your Property To Us
              </h3>
              <ul className={styles.whyList}>
                {whyUsItems.map((item, i) => (
                  <li key={i} className={styles.whyItem}>
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <circle cx="9" cy="9" r="9" fill="rgba(201,168,76,0.2)" />
                      <path
                        d="M5 9l3 3 5-5"
                        stroke="#C9A84C"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="#offer-form"
              className="btn-primary"
              style={{ marginTop: "32px", display: "inline-flex" }}
            >
              <span>Get Cash Offer</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
