import { useState, type FormEvent } from 'react';
import {
  MapPin,
  Phone,
  Instagram,
  MessageCircle,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import {
  BRAND,
  SERVICE_DROPDOWN_OPTIONS,
  buildWhatsAppUrl,
} from '../data/boutiqueData';
import { BrandEmblem } from './BrandEmblem';

export function InquiryFooter() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState<string>(SERVICE_DROPDOWN_OPTIONS[0]);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [formattedMessage, setFormattedMessage] = useState<string>('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName || !trimmedPhone) {
      setErrorMsg('Please enter your name and WhatsApp or phone number so we can reply promptly.');
      return;
    }

    setErrorMsg('');
    const lines = [
      `Hello ${BRAND.name} (${BRAND.subtitle})!`,
      `I would like to book a custom order inquiry:`,
      ``,
      `Name: ${trimmedName}`,
      `Phone/WhatsApp: ${trimmedPhone}`,
      `Service: ${serviceType}`,
      notes.trim()
        ? `Saree / Occasion Notes: ${notes.trim()}`
        : `Saree / Occasion Notes: Will share photos on WhatsApp`,
    ];
    const msg = lines.join('\n');
    const url = buildWhatsAppUrl(msg);
    setFormattedMessage(msg);
    setSubmittedUrl(url);
  };

  return (
    <>
      <section id="contact" className="bg-[#FBF7F4] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] text-[#5E684B] uppercase">
              Custom Order Inquiry
            </p>
            <h2
              className="mt-2 font-serif font-semibold leading-tight text-[#6A4565]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.55rem)' }}
            >
              Start Your Bespoke Outfit
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4E414A] sm:text-[15px]">
              Fill in your requirements below to generate a pre-filled WhatsApp
              message directly to our Vidya Nagar boutique team.
            </p>
          </div>

          <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
            {/* Inquiry Form */}
            <div className="rounded-sm border border-[#B79259]/35 bg-[#F4ECE8]/65 p-6 sm:p-8 lg:col-span-7">
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-semibold text-[#2E242B]"
                    >
                      Your Name
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (submittedUrl) setSubmittedUrl(null);
                      }}
                      placeholder="e.g., Padmavathi Reddy"
                      className="mt-1.5 w-full rounded-sm border border-[#B79259]/45 bg-[#FBF7F4] px-3.5 py-2.5 text-sm text-[#2E242B] placeholder:text-[#8E7D87] transition-colors focus:border-[#6A4565] focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-phone"
                      className="block text-xs font-semibold text-[#2E242B]"
                    >
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (submittedUrl) setSubmittedUrl(null);
                      }}
                      placeholder="e.g., +91 98480 00000"
                      className="mt-1.5 w-full rounded-sm border border-[#B79259]/45 bg-[#FBF7F4] px-3.5 py-2.5 text-sm text-[#2E242B] placeholder:text-[#8E7D87] transition-colors focus:border-[#6A4565] focus:outline-none tabular-nums"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-service"
                    className="block text-xs font-semibold text-[#2E242B]"
                  >
                    Service Type
                  </label>
                  <select
                    id="inquiry-service"
                    value={serviceType}
                    onChange={(e) => {
                      setServiceType(e.target.value);
                      if (submittedUrl) setSubmittedUrl(null);
                    }}
                    className="mt-1.5 w-full rounded-sm border border-[#B79259]/45 bg-[#FBF7F4] px-3.5 py-2.5 text-sm text-[#2E242B] transition-colors focus:border-[#6A4565] focus:outline-none"
                  >
                    {SERVICE_DROPDOWN_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-notes"
                    className="block text-xs font-semibold text-[#2E242B]"
                  >
                    Saree Color, Occasion &amp; Design Notes
                  </label>
                  <textarea
                    id="inquiry-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => {
                      setNotes(e.target.value);
                      if (submittedUrl) setSubmittedUrl(null);
                    }}
                    placeholder="Mention your saree color, event date, neckline idea, or whether you prefer maggam or computer embroidery..."
                    className="mt-1.5 w-full resize-none rounded-sm border border-[#B79259]/45 bg-[#FBF7F4] px-3.5 py-2.5 text-sm text-[#2E242B] placeholder:text-[#8E7D87] transition-colors focus:border-[#6A4565] focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs font-medium text-[#6A4565]">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#B79259]/70 bg-[#6A4565] px-7 py-3 text-sm font-medium text-[#FBF7F4] transition-colors duration-200 hover:bg-[#4F314B] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 text-[#D9BF93]" aria-hidden="true" />
                  <span>Prepare WhatsApp Inquiry</span>
                </button>
              </form>

              {submittedUrl && (
                <div className="mt-6 rounded-sm border border-[#5E684B]/40 bg-[#FBF7F4] p-5">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#5E684B]" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#2E242B]">
                        Your WhatsApp message is ready
                      </p>
                      <p className="mt-1 text-xs text-[#5E505A]">
                        Tap below to open WhatsApp chat with {BRAND.phoneDisplay} and share saree photos directly.
                      </p>
                      <pre className="mt-3 whitespace-pre-wrap rounded-sm border border-[#B79259]/25 bg-[#F4ECE8] p-3 font-sans text-xs leading-relaxed text-[#4E414A]">
                        {formattedMessage}
                      </pre>
                      <a
                        href={submittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#5E684B] px-5 py-2.5 text-sm font-medium text-[#FBF7F4] transition-colors hover:bg-[#48503A]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Order via WhatsApp</span>
                        <ExternalLink className="h-3.5 w-3.5 opacity-85" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Studio Contact Card */}
            <div className="flex flex-col justify-between rounded-sm border border-[#B79259]/35 bg-[#EEF0EA]/55 p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center gap-3.5">
                  <BrandEmblem className="h-14 w-14" />
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#6A4565]">
                      {BRAND.name}
                    </h3>
                    <p className="text-xs text-[#5E684B]">
                      {BRAND.subtitle} · Guntur
                    </p>
                  </div>
                </div>

                <div className="mt-7 space-y-6 border-t border-[#B79259]/25 pt-6">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#B79259]/45 bg-[#FBF7F4] text-[#5E684B]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#2E242B]">Studio Address</p>
                      <p className="mt-1 text-sm leading-relaxed text-[#4E414A]">
                        {BRAND.addressShort}
                      </p>
                      <p className="text-xs text-[#5E505A]">
                        Near Lakshmi Ammavari Temple, Andhra Pradesh
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#B79259]/45 bg-[#FBF7F4] text-[#5E684B]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#2E242B]">Phone &amp; WhatsApp</p>
                      <a
                        href={`tel:+${BRAND.phoneDigits}`}
                        className="mt-1 block text-sm font-medium text-[#6A4565] tabular-nums transition-colors hover:text-[#4F314B]"
                      >
                        {BRAND.phoneDisplay}
                      </a>
                      <a
                        href={BRAND.whatsappBase}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-flex items-center gap-1 text-xs text-[#5E684B] hover:underline"
                      >
                        <span>Start WhatsApp chat</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#B79259]/45 bg-[#FBF7F4] text-[#5E684B]">
                      <Instagram className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#2E242B]">Instagram</p>
                      <a
                        href={BRAND.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#6A4565] transition-colors hover:underline"
                      >
                        <span>{BRAND.instagramHandle}</span>
                        <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
                      </a>
                      <p className="mt-0.5 text-xs text-[#5E505A]">
                        Daily blouse embroidery reveals &amp; custom orders
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-[#B79259]/25 pt-5">
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${BRAND.name}! I would like to visit your Vidya Nagar studio to discuss a custom blouse order.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#B79259] bg-[#FBF7F4] px-5 py-2.5 text-sm font-medium text-[#6A4565] transition-colors hover:bg-[#6A4565] hover:text-[#FBF7F4]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Book a Studio Visit</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#B79259]/30 bg-[#4F314B] text-[#EDE3EA]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="flex items-center gap-3.5">
              <BrandEmblem className="h-12 w-12" ringClassName="border border-[#D9BF93]" />
              <div>
                <p className="font-serif text-lg font-semibold tracking-[0.07em] text-[#FBF7F4]">
                  {BRAND.name}
                </p>
                <p className="text-xs text-[#D9BF93]">
                  {BRAND.tagline}
                </p>
              </div>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs text-[#EDE3EA]/85">
              <a href="#home" className="whitespace-nowrap transition-colors hover:text-[#D9BF93]">Home</a>
              <a href="#collections" className="whitespace-nowrap transition-colors hover:text-[#D9BF93]">Designs</a>
              <a href="#services" className="whitespace-nowrap transition-colors hover:text-[#D9BF93]">Services</a>
              <a href="#our-craft" className="whitespace-nowrap transition-colors hover:text-[#D9BF93]">Process</a>
              <a href="#contact" className="whitespace-nowrap transition-colors hover:text-[#D9BF93]">Contact</a>
            </nav>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-3 border-t border-[#D9BF93]/20 pt-6 text-xs text-[#DFD1DC]/85 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} {BRAND.name} ({BRAND.subtitle}). {BRAND.addressShort}.</p>
            <p className="tabular-nums">
              WhatsApp: {BRAND.phoneDisplay} · Instagram: {BRAND.instagramHandle}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
