import './globals.css';
import { Cormorant_Garamond, Cardo } from 'next/font/google';

const cormorant = Cormorant_Garamond({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    style: ['normal', 'italic'],
    variable: '--font-cormorant',
    display: 'swap',
});



const cardo = Cardo({
    subsets: ['latin'],
    weight: ['400', '700'],
    style: ['normal', 'italic'],
    variable: '--font-cardo',
    display: 'swap',
});

import { SITE_NAME, SITE_URL } from '@/lib/config';
import Nav from '@/components/layout/Nav';
import Footer from '@/components/layout/Footer';
import CommonCTA from '@/components/common/CommonCTA';
import WhatsAppFloat from '@/components/shared/WhatsAppFloat';
import Analytics from '@/components/shared/Analytics';
import CookieConsent from '@/components/shared/CookieConsent';
import Script from 'next/script';

export const viewport = { };

export const metadata = {
  metadataBase: new URL('https://www.indiacompanysetup.com'),
  title: {
    default: 'India Company Setup | Ex-Big 4 CA Team for Foreign Companies',
    template: '%s | India Company Setup',
  },
  description: 'End-to-end company setup in India for foreign businesses. Wholly owned subsidiary, branch office, LLP. Ex-Big 4 led CA team. 100+ companies incorporated. Free consultation.',
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.svg', apple: '/favicon.svg' },
};

const GA4_ID = 'G-VFH7W7VQ44';
const GTM_ID = 'GT-WKRW9GQZ';
const GAD_ID = 'AW-16749732375';

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${cardo.variable}`}>
      <head>
        <link rel="preload" href="/banners-and-logos/1.webp" as="image" type="image/webp" />
        <Script id="datalayer-init" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          window._icsTrack = function(event, params) {
            window.dataLayer.push({ event: event, ...(params || {}) });
          };
        ` }} />
      </head>
      <body>
        <noscript>
          <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} />
        </noscript>
        <Nav />
        <main>{children}</main>
        <CommonCTA />
        <Footer />
        <WhatsAppFloat />
        <CookieConsent />
        <Analytics />
        <Script id="gtm-script" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: `
          (function(w,d,s,l,i){
            w[l]=w[l]||[];
            w[l].push({'gtm.start': new Date().getTime(), event:'gtm.js'});
            var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),
                dl=l!='dataLayer'?'&l='+l:'';
            j.async=true;
            j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
            f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','${GTM_ID}');
        ` }} />
        <Script id="ga4-script" strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`} />
        <Script id="ga4-config" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: `
          gtag('js', new Date());
          gtag('config', '${GA4_ID}', { send_page_view: false, transport_type: 'beacon' });
          gtag('config', '${GAD_ID}');
        ` }} />
        <Script id="zsiq-init" strategy="afterInteractive">
        {`
          window.$zoho=window.$zoho||{};
          $zoho.salesiq=$zoho.salesiq||{};
          window.dataLayer=window.dataLayer||[];
          $zoho.salesiq.ready=function(){
            var leadSent=false;
            function siqLead(method){
              if(leadSent) return;
              leadSent=true;
              window.dataLayer.push({ event: 'generate_lead', lead_source: 'salesiq_chat', method: method });
            }
            try { $zoho.salesiq.visitor.chat(function(){ siqLead('chat'); }); } catch(e) {}
            try { $zoho.salesiq.visitor.offlineMessage(function(){ siqLead('offline_message'); }); } catch(e) {}
          };
          $zoho.salesiq.afterReady=function(){
            try { if (localStorage.getItem('cookie-consent') === 'accepted') { $zoho.salesiq.privacy.updateCookieConsent(['analytics', 'performance']); } } catch(e) {}
          };
        `}
        </Script>
        <Script
          id="zsiqscript"
          src="https://salesiq.zohopublic.in/widget?wc=siqf5cbb020dad2aaae022a7ce97450b6e92be6fba993e5c4e1a9adeeaa78268ffaea845a1c952b3a4eee4e0b40d01f7554"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
} 
