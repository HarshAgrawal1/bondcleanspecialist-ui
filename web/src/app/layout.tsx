import type { Metadata } from "next";
import Script from "next/script";
import { QuoteProvider } from "@/components/QuoteModal";
import ScrollToTop from "@/components/ScrollToTop";
import { SEO_KEYWORDS } from "@/lib/seo";
import "./globals.css";

const GTM_ID = "GTM-PVHWG3KL";
const GTM_ENABLED = process.env.NODE_ENV === "production";

export const metadata: Metadata = {
  title: "Bond Clean Specialist | Cleaning for Homes and Businesses",
  description:
    "Residential and commercial cleaning across Brisbane and the Gold Coast. Bond cleaning, spring cleaning, carpets, ovens and commercial work, quoted to the property.",
  keywords: [...SEO_KEYWORDS],
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  verification: {
    google: "Wx6_ydO3ZQvFhNLyAZpggXjv5zC50uR-rv8higyfuVk",
    other: {
      "business-profile-verification":
        "n84KSqN5JIhL2Na508V1_NLvRRXJZ_hiWxotVlBExOo",
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Merriweather:wght@700&family=Source+Sans+3:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-full flex-col">
        {GTM_ENABLED && (
          <>
            <Script
              id="gtm"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`,
              }}
            />
            <noscript>
              <iframe
                src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
                height="0"
                width="0"
                style={{ display: "none", visibility: "hidden" }}
                title="Google Tag Manager"
              />
            </noscript>
          </>
        )}
        <QuoteProvider>
          {children}
          <ScrollToTop />
        </QuoteProvider>
      </body>
    </html>
  );
}
