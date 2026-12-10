import '@fontsource-variable/inter/wght.css';
import '@fontsource-variable/cormorant-garamond/wght.css';
import './globals.css';
import { asset, business } from '../config/business';

const title = 'Mehndi By Siddharth | Bridal Mehndi Artist in Samastipur, Bihar';
const description = 'Explore bridal and occasion mehndi by Mehndi By Siddharth in Samastipur, Bihar. Enquire directly about wedding designs, availability and pricing.';
const preview = business.siteUrl
  ? new URL(asset('/branding/share.png'), business.siteUrl).href
  : undefined;

export const metadata = {
  title,
  description,
  icons: { icon: asset('/branding/icon.svg') },
  ...(business.siteUrl && {
    metadataBase: new URL(business.siteUrl),
    alternates: { canonical: business.siteUrl },
  }),
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'en_IN',
    siteName: business.name,
    ...(business.siteUrl && { url: business.siteUrl, images: [{ url: preview, width: 1200, height: 630, alt: business.name }] }),
  },
  twitter: { card: business.siteUrl ? 'summary_large_image' : 'summary', title, description, ...(business.siteUrl && { images: [preview] }) },
};

export default function Layout({ children }) {
  return <html lang="en-IN"><body>{children}</body></html>;
}
