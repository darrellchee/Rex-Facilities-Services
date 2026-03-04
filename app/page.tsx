'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  Bug,
  CircleDot,
  Facebook,
  Home,
  Instagram,
  KeyRound,
  Leaf,
  Mail,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Timer,
  UsersRound
} from 'lucide-react';
import {
  address,
  businessHours,
  businessName,
  email,
  galleryImages,
  googleMapsLink,
  phone,
  serviceAreas,
  services,
  testimonials
} from './site-config';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Areas', href: '#areas' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' }
];

const serviceIcons = [Home, Building2, KeyRound, Sparkles, Bug, ShieldCheck, CircleDot, Search];

const faqs = [
  {
    question: 'Do I need to leave the house for pest treatment?',
    answer:
      'Not always. For most general treatments you can remain onsite, but we will always provide clear pre-visit and post-visit guidance based on the specific treatment type.'
  },
  {
    question: 'What\'s included in end of lease cleaning?',
    answer:
      'Our end of lease service includes a full-room checklist covering kitchen surfaces, bathrooms, floors, dusting, and high-touch areas. Optional extras can be added where needed.'
  },
  {
    question: 'Are your products safe for pets?',
    answer:
      'We use practical treatment options selected with safety in mind. If you have pets, children, or sensitivities, let us know and we will tailor the plan and instructions.'
  },
  {
    question: 'How do quotes work?',
    answer:
      'Quotes are based on your property size, service type, and urgency. We keep pricing clear and straightforward, with no hidden surprises.'
  },
  {
    question: 'Do you service apartments and offices?',
    answer:
      'Yes. We service apartments, houses, strata spaces, and offices across Sydney, with flexible times to reduce disruption to your day.'
  },
  {
    question: 'How soon can you book?',
    answer:
      'Same-week bookings are often available depending on location and service demand. Call or message us and we will confirm the earliest available slot.'
  },
  {
    question: 'Can I combine cleaning and pest control in one visit?',
    answer:
      'In many cases, yes. We can coordinate services in a practical order and help you choose a schedule that suits your household or business operations.'
  }
];

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: businessName,
  telephone: phone,
  email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Unit 8/61 Palace St',
    addressLocality: 'Ashfield',
    addressRegion: 'NSW',
    postalCode: '2131',
    addressCountry: 'AU'
  },
  areaServed: serviceAreas,
  description:
    'Rex Facilities Services provides premium cleaning and pest control services for Sydney homes and businesses.',
  url: 'https://rexpestcontrolservices.com.au'
};

export default function HomePage() {
  const reduceMotion = useReducedMotion();
  const callHref = `tel:${phone.replace(/\s+/g, '')}`;
  const mapEmbedSrc = `https://www.google.com/maps?hl=en&q=${encodeURIComponent(
    `${businessName}, ${address}`
  )}&z=14&ie=UTF8&iwloc=B&output=embed`;
  const revealProps = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 26 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
      };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <header className="sticky top-0 z-50 border-b border-stone-200/70 bg-ivory/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#top" className="font-display text-base font-bold text-charcoal sm:text-lg">
            {businessName}
          </a>
          <nav className="hidden items-center gap-6 text-sm font-medium text-stone md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={callHref}
            className="inline-flex items-center gap-2 rounded-full bg-charcoal px-4 py-2 text-sm font-semibold text-white shadow-soft transition-transform hover:-translate-y-0.5 hover:bg-stone-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-charcoal/30"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>
        </div>
        <nav className="mx-auto flex max-w-7xl gap-5 overflow-x-auto px-4 pb-3 text-sm font-medium text-stone md:hidden sm:px-6 lg:px-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 transition-colors hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="top" className="relative overflow-x-hidden bg-ivory text-charcoal">
        <motion.section
          {...revealProps}
          className="relative isolate overflow-hidden border-b border-stone-200/60"
        >
          <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_18%_22%,rgba(186,148,94,0.2),transparent_45%),radial-gradient(circle_at_82%_35%,rgba(127,117,106,0.12),transparent_42%),linear-gradient(140deg,#fefdfb,#f5f1eb_52%,#fdfbf7)]" />
          <div className="absolute inset-0 -z-10 opacity-30 [background-image:radial-gradient(circle_at_1px_1px,rgba(46,41,35,0.18)_1px,transparent_0)] [background-size:24px_24px]" />
          <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:pb-24 lg:pt-28">
            <div>
              <p className="inline-flex items-center rounded-full border border-gold/35 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-stone">
                Sydney Cleaning + Pest Control
              </p>
              <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight tracking-tight text-charcoal sm:text-5xl lg:text-6xl">
                Spotless Spaces. Pest-Free Peace of Mind.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-stone sm:text-lg">
                Professional cleaning and pest control across Sydney, delivered by a reliable local
                team.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <motion.a
                  whileHover={reduceMotion ? undefined : { y: -2 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                  href={callHref}
                  className="inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-white shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-charcoal/30"
                >
                  Call Now
                  <Phone className="h-4 w-4" />
                </motion.a>
                <motion.a
                  whileHover={reduceMotion ? undefined : { y: -2 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white/80 px-6 py-3 text-sm font-semibold text-charcoal shadow-sm transition-colors hover:border-stone-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone/40"
                >
                  Get a Free Quote
                </motion.a>
                <a
                  href="#areas"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-stone transition-colors hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone/40"
                >
                  View Service Areas
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-7 flex flex-wrap gap-2.5 text-sm">
                {[
                  { label: 'Fast response', icon: Timer },
                  { label: 'Friendly local team', icon: UsersRound },
                  { label: 'Safe, effective treatments', icon: ShieldCheck }
                ].map((badge) => {
                  const Icon = badge.icon;
                  return (
                    <span
                      key={badge.label}
                      className="inline-flex items-center gap-2 rounded-full border border-stone-300/80 bg-white/80 px-4 py-2 font-medium text-stone shadow-sm"
                    >
                      <Icon className="h-4 w-4 text-gold" />
                      {badge.label}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="relative mx-auto h-[360px] w-full max-w-xl rounded-[2rem] border border-white/70 bg-white/80 p-8 shadow-glow backdrop-blur-xl sm:h-[420px]">
              <div className="absolute inset-0 rounded-[2rem] bg-[linear-gradient(130deg,rgba(255,255,255,0.92),rgba(255,255,255,0.38))]" />
              <div className="absolute inset-4 rounded-[1.4rem] border border-stone-200/80" />
              <div className="absolute -left-5 top-8 hidden rounded-2xl border border-white/70 bg-white/90 p-3 shadow-soft sm:block">
                <Sparkles className="h-5 w-5 text-gold" />
              </div>
              <div className="absolute -right-4 bottom-12 rounded-2xl border border-white/70 bg-white/90 p-3 shadow-soft">
                <ShieldCheck className="h-5 w-5 text-gold" />
              </div>
              <div className="absolute right-10 top-10 rounded-2xl border border-white/70 bg-white/90 p-3 shadow-soft">
                <Leaf className="h-5 w-5 text-gold" />
              </div>
              <div className="relative flex h-full items-end">
                <div className="w-full rounded-3xl border border-stone-200 bg-gradient-to-br from-white to-sand p-6 shadow-soft">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone">
                    Trusted Local Team
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold text-charcoal">
                    Premium care for homes and businesses across Sydney.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-stone">
                    Tailored cleaning programs and practical pest treatments designed for consistent,
                    long-term results.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section {...revealProps} id="services" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gold">Services</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Complete cleaning and pest solutions in one reliable team
            </h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => {
              const Icon = serviceIcons[index % serviceIcons.length];
              return (
                <motion.article
                  whileHover={reduceMotion ? undefined : { y: -6 }}
                  key={service.title}
                  className="group rounded-3xl border border-stone-200 bg-white p-5 shadow-soft transition-shadow hover:shadow-glow"
                >
                  <span className="inline-flex rounded-xl bg-sand p-2 text-gold">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-charcoal">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone">{service.description}</p>
                </motion.article>
              );
            })}
          </div>
        </motion.section>

        <motion.section
          {...revealProps}
          id="why-us"
          className="border-y border-stone-200/70 bg-white/70 px-4 py-20 sm:px-6 lg:px-8"
        >
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gold">Why Choose Us</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Practical service, clear communication, and consistently high standards
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-stone">
                We focus on the details that matter: turning up on time, working from clear
                checklists, and tailoring each job to your space, schedule, and comfort level.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  'Reliable scheduling',
                  'Clear communication',
                  'Detailed work checklist',
                  'Pet and family mindful options',
                  'Local Sydney knowledge',
                  'Satisfaction-focused service'
                ].map((point) => (
                  <div
                    key={point}
                    className="rounded-2xl border border-stone-200 bg-ivory px-4 py-3 text-sm font-medium text-stone"
                  >
                    {point}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid content-start gap-4 rounded-3xl border border-stone-200 bg-gradient-to-b from-white to-sand p-6 shadow-soft">
              <h3 className="font-display text-xl font-bold text-charcoal">Service Stats</h3>
              <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {[
                  '5+ years servicing Sydney',
                  'Hundreds of happy customers',
                  'Same-week bookings'
                ].map((item) => (
                  <div key={item} className="rounded-2xl bg-white px-4 py-4 text-sm font-semibold text-stone">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section {...revealProps} id="reviews" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gold">Testimonials</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Sydney clients who trust Rex Facilities Services
            </h2>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((review) => (
              <article
                key={`${review.name}-${review.suburb}`}
                className="rounded-3xl border border-stone-200 bg-white p-6 shadow-soft"
              >
                <div className="flex items-center gap-1 text-gold" aria-label={`${review.rating} star rating`}>
                  {Array.from({ length: review.rating }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-stone">{review.quote}</p>
                <p className="mt-4 text-sm font-semibold text-charcoal">
                  {review.name}, {review.suburb}
                </p>
              </article>
            ))}
          </div>
        </motion.section>

        <motion.section
          {...revealProps}
          id="gallery"
          className="border-y border-stone-200/70 bg-gradient-to-b from-[#fdfbf8] to-[#f7f3ec] px-4 py-20 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gold">Gallery</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Recent project highlights
              </h2>
            </div>
            <div className="mt-10 columns-1 gap-5 md:columns-2 lg:columns-3">
              {galleryImages.map((image) => (
                <figure key={image.src} className="group relative mb-5 overflow-hidden rounded-3xl shadow-soft">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={1200}
                    height={900}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="h-auto w-full transition-transform duration-500 group-hover:scale-105"
                  />
                  <figcaption className="absolute inset-x-4 bottom-4 rounded-xl bg-white/90 px-3 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-charcoal">
                    {image.label}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section {...revealProps} className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-stone-200 bg-white p-8 shadow-soft lg:p-12">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gold">About</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Local care, practical results, and service you can depend on
            </h2>
            <p className="mt-5 max-w-4xl text-base leading-relaxed text-stone">
              Rex Facilities Services helps Sydney homes and businesses stay clean, safe, and
              comfortable. We built our service around consistency, clear communication, and a
              genuine commitment to doing the job properly. From routine cleaning to targeted pest
              control, our team delivers thoughtful work that protects your space and gives you
              confidence in the result.
            </p>
          </div>
        </motion.section>

        <motion.section
          {...revealProps}
          id="areas"
          className="border-y border-stone-200/70 bg-white/70 px-4 py-20 sm:px-6 lg:px-8"
        >
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gold">Service Areas</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Areas We Cover
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-stone">
                We provide cleaning and pest control services across Sydney, with strong coverage in
                the Inner West, surrounding suburbs, and nearby business districts.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {serviceAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-stone-200 bg-white p-4 shadow-soft sm:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-charcoal">
                  <MapPin className="h-4 w-4 text-gold" />
                  {address}
                </div>
                <a
                  href={googleMapsLink}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-stone-300 px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-charcoal transition-colors hover:bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone/40"
                >
                  Directions
                </a>
              </div>
              <div className="overflow-hidden rounded-2xl border border-stone-200">
                <iframe
                  title="Rex Facilities Services Location Map"
                  src={mapEmbedSrc}
                  width="100%"
                  height="360"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section {...revealProps} id="faq" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gold">FAQ</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Common questions from Sydney clients
            </h2>
          </div>
          <div className="mt-10 grid gap-3">
            {faqs.map((item, index) => (
              <details
                key={item.question}
                className="group rounded-2xl border border-stone-200 bg-white p-5 shadow-soft"
                open={index === 0}
              >
                <summary className="cursor-pointer list-none pr-8 text-base font-semibold text-charcoal marker:hidden">
                  {item.question}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-stone">{item.answer}</p>
              </details>
            ))}
          </div>
        </motion.section>

        <motion.section
          {...revealProps}
          id="contact"
          className="border-t border-stone-200/70 bg-gradient-to-b from-[#f9f6f1] to-[#fefdfb] px-4 py-20 sm:px-6 lg:px-8"
        >
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gold">Contact</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Let&apos;s make your property cleaner, safer, and easier to manage
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-stone">
                Reach out for a quick quote, practical advice, or your next available booking. We
                service homes, apartments, offices, and commercial spaces across Sydney.
              </p>

              <div className="mt-7 space-y-3 text-sm text-stone">
                <a
                  href={callHref}
                  className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-white px-4 py-3 shadow-soft transition-colors hover:border-stone-300"
                >
                  <Phone className="h-4 w-4 text-gold" />
                  {phone}
                </a>
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-white px-4 py-3 shadow-soft transition-colors hover:border-stone-300"
                >
                  <Mail className="h-4 w-4 text-gold" />
                  {email}
                </a>
                <p className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-white px-4 py-3 shadow-soft">
                  <MapPin className="h-4 w-4 text-gold" />
                  {address}
                </p>
              </div>

              <div className="mt-6 rounded-2xl border border-stone-200 bg-white p-5 shadow-soft">
                <h3 className="font-display text-lg font-bold text-charcoal">Business Hours</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-stone">
                  {businessHours.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>

            <form className="rounded-3xl border border-stone-200 bg-white p-6 shadow-soft sm:p-8">
              <h3 className="font-display text-xl font-bold text-charcoal">Get a Free Quote</h3>
              <div className="mt-5 grid gap-4">
                <label className="grid gap-1.5 text-sm font-medium text-stone">
                  Name
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    className="h-11 rounded-xl border border-stone-300 bg-ivory px-3 text-charcoal outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20"
                  />
                </label>
                <label className="grid gap-1.5 text-sm font-medium text-stone">
                  Phone
                  <input
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    required
                    className="h-11 rounded-xl border border-stone-300 bg-ivory px-3 text-charcoal outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20"
                  />
                </label>
                <label className="grid gap-1.5 text-sm font-medium text-stone">
                  Email
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    className="h-11 rounded-xl border border-stone-300 bg-ivory px-3 text-charcoal outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20"
                  />
                </label>
                <label className="grid gap-1.5 text-sm font-medium text-stone">
                  Service
                  <select
                    name="service"
                    className="h-11 rounded-xl border border-stone-300 bg-ivory px-3 text-charcoal outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20"
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {services.map((service) => (
                      <option key={service.title} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="grid gap-1.5 text-sm font-medium text-stone">
                  Message
                  <textarea
                    name="message"
                    rows={4}
                    required
                    className="rounded-xl border border-stone-300 bg-ivory px-3 py-2 text-charcoal outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20"
                  />
                </label>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-white shadow-soft transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-charcoal/30"
                >
                  Request Quote
                </button>
                <a
                  href={callHref}
                  className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-charcoal transition-colors hover:bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone/40"
                >
                  Call Now
                </a>
              </div>
            </form>
          </div>
        </motion.section>
      </main>

      <footer className="border-t border-stone-200 bg-[#f5f1eb] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 text-sm text-stone md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-lg font-bold text-charcoal">{businessName}</p>
            <p className="mt-2">{phone}</p>
            <p>{email}</p>
            <p>{address}</p>
          </div>
          <div className="space-y-3 md:text-right">
            <div className="flex items-center gap-3 md:justify-end">
              <a
                href="#"
                aria-label="Facebook"
                className="rounded-full border border-stone-300 p-2 transition-colors hover:bg-white"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="rounded-full border border-stone-300 p-2 transition-colors hover:bg-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
            <p>© {new Date().getFullYear()} Rex Facilities Services. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
