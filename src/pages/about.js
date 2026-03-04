import Link from 'next/link';
import SEO from '../components/SEO';
import styles from '../styles/About.module.css';

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About Tribe King Properties | Brooklyn Cash Home Buyers',
  url: 'https://www.tribekingproperties.com/about',
  description: 'Learn about Tribe King Properties — Brooklyn\'s trusted cash home buyers. We help homeowners sell fast, without fees or repairs.',
  mainEntity: {
    '@type': 'RealEstateAgent',
    name: 'Tribe King Properties',
    url: 'https://www.tribekingproperties.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '947 Coney Island Ave, 2nd Floor',
      addressLocality: 'Brooklyn',
      addressRegion: 'NY',
      postalCode: '11230',
      addressCountry: 'US',
    },
  },
};

const values = [
  { title: 'Transparency', desc: 'No hidden fees, no surprises. We walk you through every step of the process so you\'re always informed.' },
  { title: 'Speed', desc: 'We know time matters. That\'s why we move fast — often getting you an offer within 24 hours of first contact.' },
  { title: 'Fairness', desc: 'Every offer we make is based on real market data. We want a deal that works well for both of us.' },
  { title: 'Integrity', desc: 'We do what we say and say what we mean. Your trust is the foundation of every transaction we make.' },
];

export default function About() {
  return (
    <>
      <SEO
        title="About Us | Brooklyn's Trusted Cash Home Buyers"
        description="Tribe King Properties is a trusted cash home buyer based in Brooklyn, NY. Learn our story, our mission, and why hundreds of New York homeowners have chosen us."
        keywords="about tribe king properties, brooklyn cash home buyers, who buys houses brooklyn, local real estate investors brooklyn NY, trusted home buyers brooklyn"
        canonical="/about"
        schema={aboutSchema}
      />

      {/* PAGE HERO */}
      <div className="page-hero">
        <div className="container">
          <nav className="page-hero-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>›</span>
            <span aria-current="page">About Us</span>
          </nav>
          <h1 className="page-hero-title">About <span>Tribe King</span><br />Properties</h1>
          <div className="gold-divider" />
          <p style={{ color: 'var(--gray)', maxWidth: '560px', fontSize: '1.05rem' }}>
            Brooklyn's most trusted cash home buyers. We're not just investors — we're your neighbors, and we care about this community.
          </p>
        </div>
      </div>

      {/* STORY SECTION */}
      <section className={`section ${styles.story}`}>
        <div className="container">
          <div className={styles.storyGrid}>
            <div className={styles.storyImages}>
              <div className={styles.imgMain}>
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700&q=80"
                  alt="Beautiful Brooklyn home purchased by Tribe King Properties"
                  loading="lazy"
                />
              </div>
              <div className={styles.imgSecondary}>
                <img
                  src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=500&q=80"
                  alt="Luxury home sold to Tribe King Properties for cash"
                  loading="lazy"
                />
              </div>
              <div className={styles.badgeFloat}>
                <strong>500+</strong>
                <span>Homes Purchased</span>
              </div>
            </div>
            <div className={styles.storyText}>
              <div className="section-label">Our Story</div>
              <h2 className="section-title">Born in Brooklyn,<br />Built for Homeowners</h2>
              <div className="gold-divider" />
              <p>
                Tribe King Properties was founded with one simple mission: to give homeowners in Brooklyn and New York a better, faster, and more dignified way to sell their homes.
              </p>
              <p>
                We've seen firsthand how stressful the traditional real estate market can be — months of waiting, expensive repairs, agent commissions, and the constant fear that a deal will fall through. We set out to fix all of that.
              </p>
              <p>
                Based right here at 947 Coney Island Ave in Brooklyn, we're a local company that understands this market deeply. We've helped hundreds of homeowners navigate difficult situations — from foreclosure and inherited properties to divorce and relocation — and we're proud of every transaction we've completed.
              </p>
              <p>
                When you work with us, you're not dealing with a faceless corporation. You're working with a dedicated team that genuinely cares about your outcome.
              </p>
              <Link href="/get-cash-offer" className="btn-primary" style={{ marginTop: '16px', display: 'inline-flex' }}>
                <span>Work With Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className={`section ${styles.mission}`}>
        <div className="container">
          <div className={styles.missionContent}>
            <div className="section-label">Our Mission</div>
            <h2 className="section-title">We Believe Selling Your<br />Home Should Be Simple</h2>
            <p className={styles.missionText}>
              Our mission is to provide homeowners with a fast, fair, and stress-free alternative to the traditional real estate process. Every homeowner deserves a respectful experience and a fair offer — regardless of their situation.
            </p>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className={`section ${styles.values}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div className="section-label">What We Stand For</div>
            <h2 className="section-title">Our Core Values</h2>
          </div>
          <div className={styles.valuesGrid}>
            {values.map((v, i) => (
              <div key={v.title} className={`card ${styles.valueCard}`}>
                <div className={styles.valueNum}>{String(i + 1).padStart(2, '0')}</div>
                <h3 className={styles.valueTitle}>{v.title}</h3>
                <p className={styles.valueDesc}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SITUATIONS WE HELP */}
      <section className={`section ${styles.situations}`}>
        <div className="container">
          <div className={styles.sitHeader}>
            <div className="section-label">Every Situation</div>
            <h2 className="section-title">We Help Homeowners In Any Circumstance</h2>
          </div>
          <div className={styles.sitGrid}>
            {[
              'Facing Foreclosure', 'Inherited Property', 'Relocating for Work',
              'Going Through Divorce', 'Behind on Taxes', 'Damaged or Distressed Property',
              'Tired Landlord', 'Downsizing', 'Financial Hardship',
            ].map((sit) => (
              <div key={sit} className={styles.sitItem}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="8" fill="rgba(201,168,76,0.15)"/>
                  <path d="M5 8l2 2 4-4" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>{sit}</span>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link href="/get-cash-offer" className="btn-primary">
              <span>Get My Cash Offer Today</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CONTACT STRIP */}
      <section className={styles.contactStrip}>
        <div className="container">
          <div className={styles.contactStripGrid}>
            <div className={styles.contactItem}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <div>
                <strong>Our Office</strong>
                <span>947 Coney Island Ave, 2nd Floor, Brooklyn, NY 11230</span>
              </div>
            </div>
            <div className={styles.contactItem}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6.12 6.12l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <div>
                <strong>Phone</strong>
                <a href="tel:+19293089191">+1 (929) 308-9191</a>
              </div>
            </div>
            <div className={styles.contactItem}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              <div>
                <strong>Email</strong>
                <a href="mailto:contact@tribekingproperties.com">contact@tribekingproperties.com</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
