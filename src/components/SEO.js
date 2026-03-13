import Head from "next/head";

const SEO = ({
  title,
  description,
  keywords,
  canonical,
  ogImage = "https://www.tribekingproperties.com/og-image.jpg",
  ogType = "website",
  noIndex = false,
  schema = null,
}) => {
  const siteName = "Tribe King Properties";
  const fullTitle = title
    ? `${title} | ${siteName}`
    : `${siteName} | We Buy Houses Fast for Cash in Brooklyn, NY`;
  const defaultDesc =
    "Tribe King Properties buys houses fast for cash in Brooklyn and New York. No fees, no commissions, no repairs needed. Get your fair cash offer today!";
  const finalDesc = description || defaultDesc;
  const finalCanonical = canonical
    ? `https://www.tribekingproperties.com${canonical}`
    : "https://www.tribekingproperties.com";

  const defaultSchema = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: "Tribe King Properties",
    url: "https://www.tribekingproperties.com",
    logo: "https://www.tribekingproperties.com/logo.png",
    description: defaultDesc,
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
    geo: {
      "@type": "GeoCoordinates",
      latitude: "40.6301",
      longitude: "-73.9604",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    sameAs: [
      "https://www.facebook.com/tribekingproperties",
      "https://www.instagram.com/tribekingproperties",
    ],
    areaServed: {
      "@type": "City",
      name: "Brooklyn, New York",
    },
    priceRange: "$$",
  };

  return (
    <Head>
      {/* Primary Meta */}
      <title>{fullTitle}</title>
      <meta name="description" content={finalDesc} />
      <meta
        name="keywords"
        content={
          keywords ||
          "we buy houses brooklyn, cash home buyers NYC, sell house fast Brooklyn, cash offer real estate, no commission home sale, sell my house as-is NYC"
        }
      />
      <meta name="author" content="Tribe King Properties" />
      <meta
        name="viewport"
        content="width=device-width, initial-scale=1, maximum-scale=5"
      />
      <meta name="theme-color" content="#C9A84C" />
      <meta
        name="robots"
        content={
          noIndex
            ? "noindex, nofollow"
            : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        }
      />
      <link rel="canonical" href={finalCanonical} />

      {/* Open Graph */}
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={finalDesc} />
      <meta property="og:url" content={finalCanonical} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta
        property="og:image:alt"
        content={`${siteName} - We Buy Houses for Cash`}
      />
      <meta property="og:locale" content="en_US" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={finalDesc} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:site" content="@tribekingprop" />

      {/* Geo Tags */}
      <meta name="geo.region" content="US-NY" />
      <meta name="geo.placename" content="Brooklyn, New York" />
      <meta name="geo.position" content="40.6301;-73.9604" />
      <meta name="ICBM" content="40.6301, -73.9604" />

      {/* Favicon */}
      <link rel="icon" type="image/x-icon" href="/favicon.png" />
      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href="/apple-touch-icon.png"
      />
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href="/favicon-32x32.png"
      />
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href="/favicon-16x16.png"
      />
      <link rel="manifest" href="/site.webmanifest" />

      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema || defaultSchema),
        }}
      />

      {/* Preconnect */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link rel="preconnect" href="https://images.unsplash.com" />

      {/* DNS Prefetch */}
      <link rel="dns-prefetch" href="//www.google-analytics.com" />
      <link rel="dns-prefetch" href="//www.googletagmanager.com" />

      {/* Google Tag Manager - replace GTM-XXXXXXX with actual ID */}
      {/* <script dangerouslySetInnerHTML={{ __html: `(function(w,d,s,l,i){...})(window,document,'script','dataLayer','GTM-XXXXXXX');` }} /> */}
    </Head>
  );
};

export default SEO;
