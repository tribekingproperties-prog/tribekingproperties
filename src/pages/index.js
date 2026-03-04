import Link from "next/link";
import SEO from "../components/SEO";
import styles from "../styles/Home.module.css";

const UNSPLASH_HOUSES = [
  "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1600&q=80",
  "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80",
  "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80",
  "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800&q=80",
];

const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "RealEstateAgent",
      "@id": "https://www.tribekingproperties.com/#organization",
      name: "Tribe King Properties",
      url: "https://www.tribekingproperties.com",
      logo: "https://www.tribekingproperties.com/logo.png",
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
      areaServed: { "@type": "City", name: "Brooklyn, New York" },
      description:
        "We buy houses fast for cash in Brooklyn and New York. No fees, no commissions, no repairs needed.",
    },
    {
      "@type": "WebPage",
      "@id": "https://www.tribekingproperties.com/#webpage",
      url: "https://www.tribekingproperties.com",
      name: "Tribe King Properties | We Buy Houses Fast for Cash in Brooklyn, NY",
      isPartOf: { "@id": "https://www.tribekingproperties.com/#organization" },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.tribekingproperties.com",
          },
        ],
      },
    },
  ],
};

const steps = [
  {
    num: "01",
    title: "Contact Us",
    desc: "Fill out our short form or give us a call. We'll gather some basic information about your property.",
  },
  {
    num: "02",
    title: "Get Your Offer",
    desc: "We'll evaluate your property and present you with a fair, no-obligation cash offer — often within 24 hours.",
  },
  {
    num: "03",
    title: "Choose Your Date",
    desc: "You pick the closing date that works best for you. We work on your schedule, not ours.",
  },
  {
    num: "04",
    title: "Get Paid",
    desc: "Close the deal and walk away with cash in hand. No waiting, no surprises — just a smooth transaction.",
  },
];

const reasons = [
  {
    icon: "💰",
    title: "Zero Fees or Commissions",
    desc: "Keep every dollar of your offer. We cover all closing costs too.",
  },
  {
    icon: "⚡",
    title: "Close in 30 days",
    desc: "We can close as fast as 30 days, or whenever is convenient for you.",
  },
  {
    icon: "🔨",
    title: "Sell As-Is",
    desc: "No repairs, no cleaning, no staging. We buy in any condition.",
  },
  {
    icon: "📋",
    title: "No Showings",
    desc: "Skip the open houses and endless tours. One visit, one fair offer.",
  },
  {
    icon: "🤝",
    title: "We Pay Off Your Mortgage",
    desc: "Have a loan? No problem. Our offer includes paying off your existing mortgage.",
  },
  {
    icon: "🏙️",
    title: "Nationwide Experts",
    desc: "We buy houses all across the USA. No matter where you are, we're ready to make you a fair offer.",
  },
];

const testimonials = [
  {
    name: "Maria T.",
    location: "Brooklyn, NY",
    quote:
      "I was skeptical at first but Tribe King Properties made the whole process painless. Got a fair offer and closed in 10 days!",
    rating: 5,
  },
  {
    name: "James R.",
    location: "Queens, NY",
    quote:
      "They were professional, honest, and quick. No hidden fees, exactly what they promised. I'd recommend them to anyone.",
    rating: 5,
  },
  {
    name: "Sandra L.",
    location: "Brooklyn, NY",
    quote:
      "After inheriting my mother's house I didn't know what to do. Tribe King helped me sell fast without any stress.",
    rating: 5,
  },
];

export default function Home() {
  return (
    <>
      <SEO
        title="We Buy Houses Fast for Cash in Brooklyn, NY"
        description="Tribe King Properties buys houses fast for cash in Brooklyn and New York. No fees, no commissions, no repairs needed. Get your fair cash offer in 24 hours!"
        keywords="we buy houses brooklyn, cash home buyers brooklyn NY, sell house fast brooklyn, sell my house as-is brooklyn, cash offer brooklyn real estate, we buy ugly houses NYC, sell house without realtor brooklyn"
        canonical="/"
        schema={homeSchema}
      />

      {/* HERO */}
      <section className={styles.hero} aria-label="Hero section">
        <div className={styles.heroBg}>
          <img
            src={UNSPLASH_HOUSES[0]}
            alt="Beautiful Brooklyn house - Tribe King Properties buys houses for cash"
            className={styles.heroBgImg}
            loading="eager"
          />
          <div className={styles.heroOverlay} />
        </div>

        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroText}>
            <div className="section-label">Anywhere in the USA</div>
            <h1 className={styles.heroTitle}>
              We Buy Houses
              <br />
              <em>Fast For Cash</em>
            </h1>
            <p className={styles.heroSubtitle}>
              No repairs. No commissions. No hassle.
              <br />
              Get a fair cash offer on your home within 24 hours.
            </p>
            <div className={styles.heroCtas}>
              <Link href="/get-cash-offer" className="btn-primary">
                <span>Get My Cash Offer</span>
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
              <a href="tel:+19293089191" className="btn-outline">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6.12 6.12l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>(929) 308-9191</span>
              </a>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className={styles.statsBar}>
          <div className="container">
            <div className={styles.statsGrid}>
              {[
                ["500+", "Houses Purchased"],
                ["24hrs", "Average Offer Time"],
                ["30 days", "Fastest Close"],
                ["50 States", "We Buy Nationwide"],
              ].map(([num, label]) => (
                <div key={label} className={styles.stat}>
                  <strong>{num}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        className={`section ${styles.howItWorks}`}
        aria-labelledby="how-it-works-heading"
      >
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className="section-label">Simple & Transparent</div>
            <h2 className="section-title" id="how-it-works-heading">
              How It Works
            </h2>
            <p className="section-desc">
              Selling your house to us is refreshingly simple. Four easy steps
              and you're done.
            </p>
          </div>

          <div className={styles.stepsGrid}>
            {steps.map((step, i) => (
              <article
                key={step.num}
                className={styles.stepCard}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className={styles.stepNum}>{step.num}</div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.desc}</p>
                {i < steps.length - 1 && (
                  <div className={styles.stepArrow}>→</div>
                )}
              </article>
            ))}
          </div>

          <div className={styles.howCta}>
            <Link href="/get-cash-offer" className="btn-primary">
              <span>Start the Process Today</span>
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section
        className={`section ${styles.whyUs}`}
        aria-labelledby="why-us-heading"
      >
        <div className="container">
          <div className={styles.whyGrid}>
            <div className={styles.whyLeft}>
              <div className="section-label">Why Tribe King</div>
              <h2 className="section-title" id="why-us-heading">
                The Smarter Way
                <br />
                to Sell Your Home
              </h2>
              <div className="gold-divider" />
              <p className="section-desc">
                Traditional home sales are slow, expensive, and stressful. We
                offer a better way — a direct cash purchase that puts you in
                control.
              </p>
              <div className={styles.comparisonTable}>
                <div className={styles.compRow}>
                  <span>Closing Time</span>
                  <span className={styles.bad}>60-90 days</span>
                  <span className={styles.good}>30 days</span>
                </div>
                <div className={styles.compRow}>
                  <span>Fees/Commissions</span>
                  <span className={styles.bad}>3-6%</span>
                  <span className={styles.good}>$0</span>
                </div>
                <div className={styles.compRow}>
                  <span>Repairs Required</span>
                  <span className={styles.bad}>Usually</span>
                  <span className={styles.good}>None</span>
                </div>
                <div className={styles.compRow}>
                  <span>Financing Fall-Through Risk</span>
                  <span className={styles.bad}>High</span>
                  <span className={styles.good}>Zero</span>
                </div>
                <div className={styles.compHeaderRow}>
                  <span></span>
                  <span>Traditional Sale</span>
                  <span>Tribe King</span>
                </div>
              </div>
              <Link
                href="/about"
                className="btn-outline"
                style={{ marginTop: "32px", display: "inline-flex" }}
              >
                <span>Learn More About Us</span>
              </Link>
            </div>
            <div className={styles.whyRight}>
              <div className={styles.reasonsGrid}>
                {reasons.map((r) => (
                  <div key={r.title} className={`card ${styles.reasonCard}`}>
                    <span className={styles.reasonIcon}>{r.icon}</span>
                    <h3 className={styles.reasonTitle}>{r.title}</h3>
                    <p className={styles.reasonDesc}>{r.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROPERTIES / HOUSES WE BUY */}
      <section
        className={`section ${styles.propertiesSection}`}
        aria-labelledby="properties-heading"
      >
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className="section-label">We Buy All Types</div>
            <h2 className="section-title" id="properties-heading">
              Properties We Purchase
            </h2>
            <p className="section-desc">
              Regardless of the condition, situation, or type — we make fair
              cash offers on all residential properties.
            </p>
          </div>
          <div className={styles.propGrid}>
            {[
              {
                img: UNSPLASH_HOUSES[2],
                label: "Single Family Homes",
                desc: "Any condition, any neighborhood",
              },
              {
                img: UNSPLASH_HOUSES[1],
                label: "Multi-Family Properties",
                desc: "Duplexes, triplexes, and more",
              },
              {
                img: UNSPLASH_HOUSES[3],
                label: "Distressed Properties",
                desc: "Foreclosure, inherited, vacant",
              },
            ].map((prop) => (
              <div key={prop.label} className={styles.propCard}>
                <div className={styles.propImgWrap}>
                  <img
                    src={prop.img}
                    alt={`${prop.label} - Tribe King Properties buys cash`}
                    loading="lazy"
                  />
                  <div className={styles.propOverlay} />
                </div>
                <div className={styles.propInfo}>
                  <h3>{prop.label}</h3>
                  <p>{prop.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section
        className={`section ${styles.testimonials}`}
        aria-labelledby="testimonials-heading"
      >
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className="section-label">What Homeowners Say</div>
            <h2 className="section-title" id="testimonials-heading">
              Real Stories, Real Results
            </h2>
          </div>
          <div className={styles.testimonialGrid}>
            {testimonials.map((t) => (
              <blockquote
                key={t.name}
                className={`card ${styles.testimonialCard}`}
                itemScope
                itemType="https://schema.org/Review"
              >
                <div className={styles.stars}>{"★".repeat(t.rating)}</div>
                <p className={styles.testimonialQuote} itemProp="reviewBody">
                  "{t.quote}"
                </p>
                <footer className={styles.testimonialAuthor}>
                  <span
                    itemProp="author"
                    itemScope
                    itemType="https://schema.org/Person"
                  >
                    <span itemProp="name">{t.name}</span>
                  </span>
                  <span>{t.location}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className={styles.ctaBanner} aria-label="Call to action">
        <div className="container">
          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>Ready to Get Your Cash Offer?</h2>
            <p className={styles.ctaDesc}>
              No obligation. No pressure. Just a fair cash offer for your home.
            </p>
            <div className={styles.ctaBtns}>
              <Link href="/get-cash-offer" className="btn-primary">
                <span>Get My Free Cash Offer</span>
              </Link>
              <a href="tel:+19293089191" className={styles.ctaPhone}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6.12 6.12l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <div>
                  <small>Call Us Now</small>
                  <strong>+1 (929) 308-9191</strong>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function HeroForm() {
  return (
    <div className={styles.heroFormCard}>
      <div className={styles.heroFormHeader}>
        <h2>Get Your Cash Offer</h2>
        <p>Free • No Obligation • 24-Hour Response</p>
      </div>
      <form
        action="/get-cash-offer"
        method="get"
        className={styles.heroForm}
        aria-label="Get cash offer quick form"
      >
        <div className="form-group">
          <label className="form-label" htmlFor="hero-address">
            Property Address
          </label>
          <input
            type="text"
            id="hero-address"
            name="address"
            className="form-input"
            placeholder="123 Main St, Brooklyn, NY"
            autoComplete="street-address"
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="hero-name">
            Your Name
          </label>
          <input
            type="text"
            id="hero-name"
            name="name"
            className="form-input"
            placeholder="John Smith"
            autoComplete="name"
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="hero-phone">
            Phone Number
          </label>
          <input
            type="tel"
            id="hero-phone"
            name="phone"
            className="form-input"
            placeholder="+1 (929) 000-0000"
            autoComplete="tel"
          />
        </div>
        <button type="submit" className={`btn-primary ${styles.heroFormBtn}`}>
          <span>Get My Cash Offer →</span>
        </button>
        <p className={styles.heroFormDisclaimer}>
          By submitting, you agree to our{" "}
          <Link href="/privacy-policy">Privacy Policy</Link>.
        </p>
      </form>
    </div>
  );
}
