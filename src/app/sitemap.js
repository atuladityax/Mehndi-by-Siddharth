import { business } from '../config/business';

export const dynamic = 'force-static';

export default function sitemap() {
  return business.siteUrl ? [{ url: business.siteUrl }] : [];
}
