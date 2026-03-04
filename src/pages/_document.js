import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en" dir="ltr">
      <Head>
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,900;1,400;1,700&family=Jost:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />

        {/* Meta charset */}
        <meta charSet="utf-8" />

        {/* Web App Manifest */}
        <link rel="manifest" href="/site.webmanifest" />

        {/* Theme */}
        <meta name="theme-color" content="#C9A84C" />
        <meta name="msapplication-TileColor" content="#0A0A0A" />

        {/* Favicons */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

        {/* Google Tag Manager (replace GTM-XXXXXXX with actual ID when live) */}
        {/* 
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-XXXXXXX');`
          }}
        />
        */}
      </Head>
      <body>
        {/* GTM noscript (replace GTM-XXXXXXX when live) */}
        {/* <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-XXXXXXX" height="0" width="0" style={{display:'none',visibility:'hidden'}} /></noscript> */}

        {/* Skip to main content for accessibility */}
        <a
          href="#main-content"
          className="skip-link"
          style={{
            position: "absolute",
            top: "-100px",
            left: "16px",
            background: "#C9A84C",
            color: "#0A0A0A",
            padding: "8px 16px",
            fontWeight: "700",
            zIndex: 9999,
            transition: "top 0.3s",
          }}
        >
          Skip to main content
        </a>

        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
