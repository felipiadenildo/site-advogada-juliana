import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import siteData from '@/content/site.json';

// Imagem de compartilhamento (WhatsApp, redes sociais), gerada no build.
// Logo oficial em vetor, sobre o vinho institucional da marca.
export const alt = `${siteData.firmName} - Direito Previdenciário`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const brandBurgundy = '#590F12';

export default async function Image() {
  const logoSvg = await readFile(
    join(process.cwd(), 'src/assets/logo-horizontal-light-on-burgundy.svg'),
    'base64'
  );
  // Fonte embutida (Lato, OFL, recortada para o latim): a fonte padrão do
  // gerador mede mal letras acentuadas e abre espaços irregulares no texto.
  const lato = await readFile(
    join(process.cwd(), 'src/assets/Lato-Regular-latin.ttf')
  );
  const cities = siteData.offices
    .map((office) => `${office.city} (${office.state})`)
    .join(' e ');

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: brandBurgundy,
        color: 'white',
      }}
    >
      <img
        src={`data:image/svg+xml;base64,${logoSvg}`}
        width={760}
        height={228}
        alt=""
      />
      <div
        style={{
          width: 120,
          height: 2,
          backgroundColor: 'rgba(255,255,255,0.5)',
          marginTop: 36,
          marginBottom: 36,
        }}
      />
      <div style={{ fontSize: 44, letterSpacing: 2 }}>
        Direito Previdenciário
      </div>
      <div style={{ fontSize: 28, marginTop: 16, opacity: 0.8 }}>
        {`Escritórios em ${cities}`}
      </div>
    </div>,
    {
      ...size,
      fonts: [{ name: 'Lato', data: lato, style: 'normal', weight: 400 }],
    }
  );
}
