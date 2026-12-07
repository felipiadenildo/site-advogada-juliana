import type { MetadataRoute } from 'next';
import siteData from '@/content/site.json';

// Data da última mudança real de conteúdo de cada página (AAAA-MM-DD).
// Atualize à mão quando o conteúdo mudar: gerar a data no build marcaria
// todas as páginas como novas a cada deploy, e o Google passa a ignorar o campo.
const lastModified = {
  home: '2026-12-07',
  privacy: '2026-08-29',
};

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = `https://${siteData.domain}`;

  return [
    {
      url: baseUrl,
      lastModified: lastModified.home,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${baseUrl}/politica-de-privacidade`,
      lastModified: lastModified.privacy,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];
}
