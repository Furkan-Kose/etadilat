import type { MetadataRoute } from 'next'

import { services } from '@/data/services';
 
export default function sitemap(): MetadataRoute.Sitemap {

    const serviceUrls = services.map((service) => ({
        url: `https://etadilat.com.tr/hizmetlerimiz/${service.id}`,
        lastModified: new Date(),
      }));

  return [
    {
      url: 'https://etadilat.com.tr/',
      lastModified: new Date(),
    },
    {
      url: 'https://etadilat.com.tr/hizmetlerimiz',
      lastModified: new Date(),
    },
    {
      url: 'https://etadilat.com.tr/hakkimizda',
      lastModified: new Date(),
    },
    {
      url: 'https://etadilat.com.tr/instagram',
      lastModified: new Date(),
    },
    {
      url: 'https://etadilat.com.tr/iletisim',
      lastModified: new Date(),
    },
    ...serviceUrls
  ]
}