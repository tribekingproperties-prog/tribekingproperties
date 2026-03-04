import Link from 'next/link';
import SEO from '../components/SEO';
import styles from '../styles/404.module.css';

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found | Tribe King Properties"
        description="The page you're looking for could not be found. Return to Tribe King Properties to get your cash offer."
        noIndex={true}
      />
      <section className={styles.notFound}>
        <div className="container">
          <div className={styles.content}>
            <div className={styles.errorCode}>404</div>
            <h1 className={styles.title}>Page Not Found</h1>
            <p className={styles.desc}>
              The page you're looking for doesn't exist or has been moved. Let's get you back on track.
            </p>
            <div className={styles.actions}>
              <Link href="/" className="btn-primary">
                <span>Go to Homepage</span>
              </Link>
              <Link href="/get-cash-offer" className="btn-outline">
                <span>Get Cash Offer</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
