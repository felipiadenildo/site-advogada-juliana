import Link from 'next/link';
import Image from 'next/image';
import { Mail, MapPin, Clock, Globe } from 'lucide-react';
import siteData from '@/content/site.json';
import SocialLinks from './icons/SocialLinks';
import WhatsAppIcon from './icons/WhatsAppIcon';

function formatPhone(phoneNumber: string) {
  return phoneNumber.replace(/^55(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
}

const iconClass = 'w-4 h-4 mt-0.5 shrink-0 text-brand-primary';
const linkClass = 'hover:text-brand-primary transition-colors';
const headingClass = 'text-brand-secondary font-semibold mb-3';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white text-gray-600 px-6 md:px-12 py-12 border-t border-gray-200">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-sm">
        <div>
          <Image
            src="/images/logo-horizontal-dark.svg"
            alt={siteData.firmName}
            width={320}
            height={98}
            className="h-[88px] w-auto mb-4"
          />
          <p className="mb-2">
            Direito Previdenciário com compromisso e responsabilidade.
          </p>
          <p className="mb-4">{siteData.oabNumber}</p>
          <SocialLinks className="flex items-center gap-4 text-gray-500" />
        </div>

        <div>
          <h2 className={headingClass}>Escritórios</h2>
          <div className="space-y-5">
            {siteData.offices.map((office) => {
              const number = siteData.whatsapp.numbers.find(
                (entry) => entry.region === office.region
              );
              return (
                <div key={office.region}>
                  <h3 className="text-brand-secondary font-medium mb-1.5">
                    {office.region}
                  </h3>
                  <ul className="space-y-1.5">
                    {number && (
                      <li className="flex items-start gap-2">
                        <WhatsAppIcon className={iconClass} />
                        <a
                          href={`https://wa.me/${number.phoneNumber}?text=${encodeURIComponent(siteData.whatsapp.defaultMessage)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={linkClass}
                        >
                          {formatPhone(number.phoneNumber)}
                          <span className="sr-only">
                            {' '}
                            (WhatsApp, abre em nova aba)
                          </span>
                        </a>
                      </li>
                    )}
                    <li className="flex items-start gap-2">
                      <MapPin className={iconClass} aria-hidden="true" />
                      <a
                        href={office.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        <address className="not-italic">
                          {office.streetAddress}, {office.neighborhood}
                          <br />
                          {office.city} - {office.state}, {office.postalCode}
                        </address>
                        <span className="sr-only">
                          (ver no Google Maps, abre em nova aba)
                        </span>
                      </a>
                    </li>
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <h2 className={headingClass}>Atendimento</h2>
          <ul className="space-y-2.5">
            <li className="flex items-start gap-2">
              <Globe className={iconClass} aria-hidden="true" />
              <span>{siteData.serviceArea}</span>
            </li>
            <li className="flex items-start gap-2">
              <Clock className={iconClass} aria-hidden="true" />
              <span className="whitespace-pre-line">
                {siteData.businessHours}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Mail className={iconClass} aria-hidden="true" />
              <a
                href={`mailto:${siteData.emails[0].address}`}
                className={`${linkClass} break-all`}
              >
                {siteData.emails[0].address}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-5xl mx-auto pt-8 mt-8 border-t border-gray-200 text-xs text-gray-500 flex flex-col sm:flex-row sm:justify-between gap-2">
        <span>
          &copy; {currentYear} {siteData.firmName}. Todos os direitos
          reservados.
        </span>
        <Link href="/politica-de-privacidade" className={linkClass}>
          Política de Privacidade
        </Link>
      </div>
    </footer>
  );
}
