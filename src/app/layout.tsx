import type { Metadata } from "next";
import { Suspense } from "react";
import { Playfair_Display, Montserrat, Kanit } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import TrackingPixelsLoader from "@/components/analytics/TrackingPixelsLoader";
import CookieConsent from "@/components/compliance/CookieConsent";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import { getTrackingConfigStaticSafe } from "@/lib/tracking";
import { getGlobalSiteConfig } from "@/lib/site-data";

const GOOGLE_TAG_ID = (
  process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ||
  process.env.NEXT_PUBLIC_GOOGLE_TAG_ID ||
  "AW-18604944391"
).trim();
const GA_MEASUREMENT_ID = (process.env.NEXT_PUBLIC_GA_ID || "G-B5DBD2HE6R").trim();
const RAW_META_PIXEL_ID = (
  process.env.NEXT_PUBLIC_META_PIXEL_ID || "1677093430487382"
).trim();
const META_PIXEL_ID = /^\d{10,20}$/.test(RAW_META_PIXEL_ID) ? RAW_META_PIXEL_ID : "";
const RECAPTCHA_SITE_KEY = (process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "").trim();

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["latin", "thai"],
  weight: ["300", "400"],
});

// Ekkamai (Thai display face used by .thai-h) is not in next/font's registry —
// load it from Google Fonts directly. The cinematic CSS references it by its
// public family name with a Playfair Display fallback.

export const metadata: Metadata = {
  title: "Indigo Maenam · Luxury 3-Bedroom Pool Villas in Koh Samui · THB 15.99M",
  description:
    "Indigo Maenam is an exclusive collection of eight luxury 3-bedroom private pool villas in Maenam Soi 7, Koh Samui, Thailand. Starting from THB 15.99M. Built area 240–260 sqm, 456–678 sqm plots with 26 sqm saltwater pool and 36 sqm terrace. Freehold and leasehold available.",
  keywords: [
    "Indigo Maenam",
    "Koh Samui luxury villa",
    "pool villa for sale Samui",
    "Maenam Soi 7 villa",
    "buy villa Koh Samui",
    "3 bedroom pool villa Thailand",
    "luxury real estate Koh Samui",
    "Samui investment property",
    "Koh Samui holiday home",
    "Thailand retirement villa",
  ],
  authors: [{ name: "Indigo Living Koh Samui" }],
  alternates: { canonical: "https://www.indigomaenam.com/" },
  openGraph: {
    title: "Indigo Maenam · Luxury 3-Bedroom Pool Villas in Koh Samui · THB 15.99M",
    description:
      "Only 8 exclusive private pool villas in Maenam Soi 7, Koh Samui. 3 ensuite bedrooms, 26 sqm saltwater pool, 36 sqm shaded terrace, 456–678 sqm land plots. Starting from THB 15.99M.",
    url: "https://www.indigomaenam.com/",
    siteName: "Indigo Maenam",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://www.indigomaenam.com/wp-content/uploads/2026/09/Indigo-4-8.jpg",
        width: 1920,
        height: 1080,
        alt: "Indigo Maenam luxury pool villa dusk architectural elevation in Koh Samui",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Indigo Maenam · Luxury 3-Bedroom Pool Villas in Koh Samui",
    description:
      "Eight exclusive 3-bedroom pool villas in Maenam Soi 7. 26 sqm saltwater pool, 36 sqm terrace, 456–678 sqm plots. Starting from THB 15.99M.",
    images: ["https://www.indigomaenam.com/wp-content/uploads/2026/09/Indigo-4-8.jpg"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [tracking, siteConfig] = await Promise.all([
    getTrackingConfigStaticSafe(),
    getGlobalSiteConfig({ skipNoStore: true }),
  ]);

  const headGoogleAdsId =
    tracking.googleTagIds.find((id) => /^AW-/i.test(id)) || GOOGLE_TAG_ID;
  const headGaId =
    tracking.googleTagIds.find((id) => /^G-/i.test(id)) || GA_MEASUREMENT_ID;
  const headMetaPixelId = tracking.metaPixelId || META_PIXEL_ID;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(headGoogleAdsId)}`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('set', 'url_passthrough', true);
gtag('set', 'ads_data_redaction', true);
gtag('consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  region: ['AT','BE','BG','CH','CY','CZ','DE','DK','EE','ES','FI','FR','GB','GR','HR','HU','IE','IS','IT','LI','LT','LU','LV','MT','NL','NO','PL','PT','RO','SE','SI','SK'],
  wait_for_update: 500
});
gtag('consent', 'default', {
  analytics_storage: 'granted',
  ad_storage: 'granted',
  ad_user_data: 'granted',
  ad_personalization: 'granted'
});
var imMarketingGranted = false;
var imLeadEmail = '';
var imLeadPhone = '';
try {
  var cRaw = localStorage.getItem('im_cookie_consent_v1');
  if (cRaw) {
    var c = JSON.parse(cRaw);
    if (typeof c.analytics === 'boolean' && typeof c.marketing === 'boolean') {
      imMarketingGranted = c.marketing;
      gtag('consent', 'update', {
        analytics_storage: c.analytics ? 'granted' : 'denied',
        ad_storage: c.marketing ? 'granted' : 'denied',
        ad_user_data: c.marketing ? 'granted' : 'denied',
        ad_personalization: c.marketing ? 'granted' : 'denied'
      });
    }
  }
} catch (e) {}
try {
  if (window.location && window.location.pathname === '/thank-you') {
    var lRaw = sessionStorage.getItem('im_last_lead');
    if (lRaw) {
      var l = JSON.parse(lRaw);
      if (l && (!l.ts || Date.now() - l.ts < 1800000) && (l.email || l.phone)) {
        var ud = {};
        if (l.email) {
          imLeadEmail = String(l.email).trim().toLowerCase();
          ud.email = imLeadEmail;
        }
        if (l.phone) {
          imLeadPhone = String(l.phone);
          ud.phone_number = imLeadPhone;
        }
        gtag('set', 'user_data', ud);
      }
    }
  }
} catch (e) {}
gtag('js', new Date());
gtag('config', ${JSON.stringify(headGoogleAdsId)});
window.__imConfiguredGoogleDestinations = window.__imConfiguredGoogleDestinations || {};
window.__imConfiguredGoogleDestinations[${JSON.stringify(headGoogleAdsId)}] = true;${
  headGaId && headGaId !== headGoogleAdsId
    ? `
gtag('config', ${JSON.stringify(headGaId)});
window.__imConfiguredGoogleDestinations[${JSON.stringify(headGaId)}] = true;`
    : ""
}${
  headMetaPixelId
    ? `
(function(){
  var p = (window.location && window.location.pathname) || '';
  if (p === '/admin' || p.indexOf('/admin/') === 0 || p === '/agent-sales' || p.indexOf('/agent-sales/') === 0) return;
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  fbq('consent', imMarketingGranted ? 'grant' : 'revoke');
  if (imMarketingGranted && (imLeadEmail || imLeadPhone)) {
    var fbAdv = {};
    if (imLeadEmail) fbAdv.em = imLeadEmail;
    if (imLeadPhone) fbAdv.ph = imLeadPhone.replace(/[^+\\d]/g, '');
    fbq('init', ${JSON.stringify(headMetaPixelId)}, fbAdv);
  } else {
    fbq('init', ${JSON.stringify(headMetaPixelId)});
  }
  fbq('track', 'PageView');
  window.__imMetaPixelInitialized = ${JSON.stringify(headMetaPixelId)};
})();`
    : ""
}`,
          }}
        />
        {RECAPTCHA_SITE_KEY && (
          <script
            async
            defer
            src={`https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(RECAPTCHA_SITE_KEY)}`}
          />
        )}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Ekkamai is not in next/font's registry, so it loads from Google
            Fonts directly. The App Router root layout applies site-wide. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Ekkamai:wght@300;400&display=swap"
          rel="stylesheet"
        />
        <link
          rel="icon"
          type="image/png"
          href="/wp-content/uploads/2026/09/White-Indigo-500-x-250-px-1024x614.png"
        />
        <link
          rel="apple-touch-icon"
          href="/wp-content/uploads/2026/09/White-Indigo-500-x-250-px-1024x614.png"
        />
        <meta name="geo.region" content="TH-84" />
        <meta name="geo.placename" content="Maenam, Koh Samui, Surat Thani, Thailand" />
        <meta name="geo.position" content="9.5694;99.9962" />
        <meta name="ICBM" content="9.5694, 99.9962" />
      </head>
      <body
        className={`${playfair.variable} ${montserrat.variable} ${kanit.variable} antialiased`}
      >
        {children}
        <Toaster />
        {headMetaPixelId && (
          <noscript>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              height="1"
              width="1"
              style={{ display: "none" }}
              alt=""
              src={`https://www.facebook.com/tr?id=${headMetaPixelId}&ev=PageView&noscript=1`}
            />
          </noscript>
        )}
        {/* Google Ads + Meta advertising pixels — configured via /admin/tracking
            or environment variables; skips /admin and /agent-sales. */}
        <Suspense fallback={null}>
          <TrackingPixelsLoader />
        </Suspense>
        <Suspense fallback={null}>
          <CookieConsent />
          <FloatingWhatsApp whatsappNumber={siteConfig.whatsappNumber} />
        </Suspense>
      </body>
    </html>
  );
}
