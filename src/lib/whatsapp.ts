import siteData from '@/content/site.json';

// Número usado nos botões principais (topo, menu, flutuante, serviços...).
// A ordem da lista é só de exibição (DF primeiro); o principal é marcado com
// `primary: true` em site.json, para a ordem não mudar o destino dos botões.
export const primaryWhatsApp =
  siteData.whatsapp.numbers.find(
    (number) => 'primary' in number && number.primary
  ) ?? siteData.whatsapp.numbers[0];
