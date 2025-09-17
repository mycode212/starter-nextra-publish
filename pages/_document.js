import { Html, Head, Main, NextScript } from 'next/document'
import Script from 'next/script'

export default function Document() {
  const meta = {
    title: 'Tourist Destination – Explore the Best Travel Spots Worldwide',
description:
  'Discover the most popular tourist destinations around the world. From stunning beaches, cultural landmarks, hidden gems, to adventure travel guides – find your next travel inspiration here.',
image: '/images/tourist-destination.jpg',
keywords:
  'tourist destination, best travel spots, travel guide, vacation ideas, world tourism, hidden gems, adventure travel, cultural landmarks, travel tips',
    bing_verification: 'B878F16014729806206D6B4CBD45B222',
    google_verification: 'HyVRDV9cHGmHU1GZrtHDAK4XzJRbI8o_RShsnppEeL0'
  }

  return (
    <Html lang="en">
      <Head>
        {/* Basic SEO */}
        <meta name="robots" content="index, follow" />
        <meta name="description" content={meta.description} />
        <meta name="keywords" content={meta.keywords} />
        <meta name="author" content="Cooking Recipe Guide" />

        {/* Open Graph */}
        <meta property="og:site_name" content={meta.title} />
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.description} />
        <meta property="og:image" content={meta.image} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_US" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@cookingrecipes" />
        <meta name="twitter:title" content={meta.title} />
        <meta name="twitter:description" content={meta.description} />
        <meta name="twitter:image" content={meta.image} />

        {/* Webmaster Verification */}
        <meta name="msvalidate.01" content={meta.bing_verification} />
        <meta
          name="google-site-verification"
          content={meta.google_verification}
        />

        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />

        {/* Schema.org JSON-LD for Recipes Website */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: meta.title,
              url: 'https://tourist-destination-six.vercel.app/',
              description: meta.description,
              publisher: {
                '@type': 'Organization',
                name: 'Cooking Recipe Guides',
                logo: {
                  '@type': 'ImageObject',
                  url: 'https://tourist-destination-six.vercel.app/logo.png'
                }
              }
            })
          }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />

        {/* Histats.com START */}
        <Script id="histats-script" strategy="afterInteractive">
          {`
            var _Hasync= _Hasync|| [];
            _Hasync.push(['Histats.start', '1,4974396,4,0,0,0,00010000']);
            _Hasync.push(['Histats.fasi', '1']);
            _Hasync.push(['Histats.track_hits', '']);
            (function() {
              var hs = document.createElement('script'); hs.type = 'text/javascript'; hs.async = true;
              hs.src = ('//s10.histats.com/js15_as.js');
              (document.getElementsByTagName('head')[0] || document.getElementsByTagName('body')[0]).appendChild(hs);
            })();
          `}
        </Script>

        <noscript>
          <a href="/" target="_blank">
            <img
              src="//sstatic1.histats.com/0.gif?4974396&101"
              alt="website counter"
              border="0"
            />
          </a>
        </noscript>
        {/* Histats.com END */}
      </body>
    </Html>
  )
}
