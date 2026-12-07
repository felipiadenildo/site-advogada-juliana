import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import siteData from '@/content/site.json';
import contactData from '@/content/contact.json';
import WhatsAppIcon from './icons/WhatsAppIcon';

function formatPhone(phoneNumber: string) {
  return phoneNumber.replace(/^55(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
}

export default function Contact() {
  return (
    <section
      id="contato"
      className="bg-gradient-to-br from-brand-primary to-brand-secondary py-20 px-6 md:px-12 text-center"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          {contactData.heading}
        </h2>
        <p className="text-white/80 text-lg mb-12 max-w-2xl mx-auto whitespace-pre-line">
          {contactData.subtext}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-sm md:max-w-4xl mx-auto">
          {siteData.whatsapp.numbers.map((number) => {
            const waHref = `https://wa.me/${number.phoneNumber}?text=${encodeURIComponent(siteData.whatsapp.defaultMessage)}`;
            const office = siteData.offices.find(
              (entry) => entry.region === number.region
            );
            return (
              <div
                key={number.phoneNumber}
                className="flex flex-col items-center rounded-2xl border border-white/10 bg-white/10 pt-8 pb-6 px-5"
              >
                <span className="text-white font-semibold">
                  {number.region}
                </span>
                <span className="text-white/70 text-sm mt-1">
                  {formatPhone(number.phoneNumber)}
                </span>
                <div className="flex items-center gap-3 mt-5">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Chamar no WhatsApp — ${number.region}`}
                    className="flex items-center justify-center w-12 h-12 rounded-full bg-brand-whatsapp hover:bg-brand-whatsapp-dark text-brand-secondary transition-colors"
                  >
                    <WhatsAppIcon className="w-6 h-6" />
                  </a>
                  <a
                    href={`tel:+${number.phoneNumber}`}
                    aria-label={`Ligar — ${number.region}`}
                    className="flex items-center justify-center w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                  >
                    <Phone className="w-6 h-6" aria-hidden="true" />
                  </a>
                </div>
                {office && (
                  <address className="not-italic flex flex-1 flex-col items-center w-full mt-6 pt-5 border-t border-white/10 text-white/70 text-sm leading-relaxed">
                    <span>{office.streetAddress}</span>
                    <span>{office.neighborhood}</span>
                    <span>
                      {office.city} - {office.state}
                    </span>
                    <a
                      href={office.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Ver endereço de ${office.region} no Google Maps`}
                      className="inline-flex items-center gap-1.5 mt-auto pt-4 text-white font-medium underline underline-offset-4 decoration-white/40 hover:decoration-white transition-colors"
                    >
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                      Ver no mapa
                    </a>
                  </address>
                )}
              </div>
            );
          })}

          {siteData.emails.map((email) => (
            <div
              key={email.address}
              className="flex flex-col items-center rounded-2xl border border-white/10 bg-white/10 pt-8 pb-6 px-5"
            >
              <span className="text-white font-semibold">E-mail</span>
              <span className="text-white/70 text-sm mt-1 break-all">
                {email.address}
              </span>
              <div className="flex items-center gap-3 mt-5">
                <a
                  href={`mailto:${email.address}`}
                  aria-label={`Enviar e-mail para ${email.address}`}
                  className="flex items-center justify-center w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  <Mail className="w-6 h-6" aria-hidden="true" />
                </a>
              </div>
              <div className="flex flex-1 flex-col items-center w-full mt-6 pt-5 border-t border-white/10 text-white/70 text-sm leading-relaxed">
                <span className="inline-flex items-center gap-1.5 text-white font-medium mb-1">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                  Horário de atendimento
                </span>
                <span className="whitespace-pre-line">
                  {siteData.businessHours}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
