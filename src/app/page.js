import { CalendarDays, Camera, ChevronDown, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Header from '../components/header';
import Gallery from '../components/sections/gallery';
import Enquiry from '../components/sections/enquiry';
import { Flower, Visual } from '../components/visual';
import { business } from '../config/business';
import { categories, heroPhoto, instagramReels, justdialRating, portfolio, portrait, services, testimonials } from '../data/content';
import { emailLink, serviceLink, whatsappLink } from '../utils/contact';

const address = `${business.address}, ${business.locality}, ${business.region} ${business.postalCode}`;
const chat = whatsappLink();

const questions = [
  ['How can I book bridal mehndi?', 'Share your wedding date, venue and the designs you have in mind. Siddharth can confirm availability, pricing and how to reserve your date.'],
  ['How early should I book for my wedding?', 'Get in touch once you know your wedding date so you can check availability and discuss timing.'],
  ['Do you offer customised mehndi designs?', 'Share the motifs and reference images you like when you enquire so Siddharth can discuss what can be included.'],
  ['What are your bridal mehndi charges?', 'Enquire with your date and the designs you would like for a quote.'],
  ['Do you provide mehndi for family members?', 'Include how many family members need mehndi and what styles they prefer so Siddharth can confirm availability.'],
  ['Do you travel outside Samastipur?', 'Share your venue and town when you enquire to check whether travel can be arranged.'],
  ['How can I check availability?', 'Send your event date, time and venue through the contact links below.'],
  ['How should I care for my mehndi after application?', 'Let the paste dry before touching it. Ask Siddharth when to remove it and what aftercare to follow for the paste used.'],
];

const steps = [
  ['Get in touch', chat ? 'Send Siddharth a message on WhatsApp.' : 'Enquire through Instagram.'],
  ['Share your plans', 'Send your date, venue and any design references.'],
  ['Discuss the details', 'Check availability and get a quote.'],
  ['Confirm your date', 'Finalise the booking directly with Siddharth.'],
];

function SectionTitle({ eyebrow, title, children }) {
  return <div className="section-title"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{children}</div>;
}

function StructuredData() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: business.name,
    ...(business.siteUrl && { url: business.siteUrl }),
    ...(business.phone && { telephone: business.phone }),
    ...(business.email && { email: business.email }),
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address,
      addressLocality: business.locality,
      addressRegion: business.region,
      postalCode: business.postalCode,
      addressCountry: 'IN',
    },
    sameAs: [business.instagram, business.justdial, business.weddingHub],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Mehndi services',
      itemListElement: services.map(({ name, description }) => ({
        '@type': 'Offer', itemOffered: { '@type': 'Service', name, description },
      })),
    },
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />;
}

export default function Home() {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Header bookingLink={chat || '#contact'} />
    <main id="main">
      <StructuredData />
      <section className="hero" id="home">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow location"><MapPin size={15} aria-hidden="true" /> Samastipur, Bihar</p>
            <h1>Mehndi <em>By Siddharth</em></h1>
            <p className="hero-line">Tradition in every stroke,<br />elegance in every design.</p>
            <p className="hero-description">Bridal and occasion mehndi in Samastipur, Bihar.</p>
            <div className="actions">
              <a className="button primary" href={chat || '#contact'}><MessageCircle size={19} aria-hidden="true" /> {chat ? 'Book on WhatsApp' : 'Enquire for your event'}</a>
              <a className="button outline" href="#portfolio">Explore portfolio</a>
            </div>
            <a className="text-link instagram-link" href={business.instagram}><Camera size={17} aria-hidden="true" /> {business.instagramHandle}</a>
          </div>
          <Visual photo={heroPhoto} label="Bridal photograph · development placeholder" className="hero-visual" priority />
        </div>
      </section>

      <section className="section" id="about">
        <div className="wrap split">
          {portrait ? <Visual photo={portrait} className="artist-portrait" /> : <div className="artist-mark" aria-hidden="true"><Flower /></div>}
          <div>
            <SectionTitle eyebrow="The artist" title="Meet Siddharth" />
            <p>Siddharth is a mehndi artist based in Begampur, Samastipur. His listed work includes bridal mehndi and designs for the hands, feet and legs.</p>
            <p>When you enquire, share the traditions, motifs and details you’d like to bring into your design.</p>
          </div>
        </div>
      </section>

      <section className="section tinted" id="services">
        <div className="wrap">
          <SectionTitle eyebrow="Services" title="Mehndi for your occasion"><p>Share your event details and enquire for pricing.</p></SectionTitle>
          <div className="service-grid">
            {services.map((service) => <article className="service-card" key={service.id} id={service.id}>
              {service.photo ? <Visual photo={service.photo} sizes="(max-width: 700px) 100vw, 25vw" /> : <Flower />}
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <a className="text-link" href={serviceLink(service)}>{chat ? 'Enquire on WhatsApp' : 'Enquire for pricing'}<span className="sr-only"> about {service.name}</span></a>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section" id="portfolio">
        <div className="wrap">
          <SectionTitle eyebrow="Portfolio" title="The designs">
            {!portfolio.length && <p>For published designs, visit Siddharth’s Instagram profile.</p>}
          </SectionTitle>
          <Gallery categories={categories} portfolio={portfolio} />
          <a className="button outline" href={business.instagram}><Camera size={18} aria-hidden="true" /> View more on Instagram</a>
        </div>
      </section>

      <section className="section tinted" aria-labelledby="approach-heading">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Why choose Siddharth</p>
            <h2 id="approach-heading">Plan the details together</h2>
          </div>
          <dl className="approach-list">
            <div><dt>Design references</dt><dd>Bring photos or motifs you’d like to discuss for your mehndi.</dd></div>
            <div><dt>Hands, feet and legs</dt><dd>Ask about coverage and design details for your occasion.</dd></div>
            <div><dt>Direct booking</dt><dd>Confirm your requirements, availability and quote with Siddharth.</dd></div>
          </dl>
        </div>
      </section>

      <section className="section dark" id="booking">
        <div className="wrap">
          <SectionTitle eyebrow="Booking" title="From enquiry to event" />
          <ol className="steps">
            {steps.map(([title, description], index) => <li key={title}>
              <span className="step-number" aria-hidden="true">{index + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>)}
          </ol>
          <a className="button light" href={chat || '#contact'}><CalendarDays size={18} aria-hidden="true" /> Check availability</a>
        </div>
      </section>

      <section className="section" id="reviews">
        <div className="wrap">
          <SectionTitle eyebrow="Customer feedback" title="Reviews & ratings" />
          <div className="rating-card">
            <p className="rating-score"><strong>{justdialRating.score}</strong> / 5</p>
            <p>Justdial rating index based on {justdialRating.count} ratings across the web.</p>
            <a className="button outline" href={business.justdial}>Read reviews on Justdial</a>
          </div>
          {testimonials.map(({ quote, name, source }) => <figure className="testimonial" key={quote}>
            <blockquote>{quote}</blockquote>
            {(name || source) && <figcaption>{source ? <a href={source}>{name || 'Read the original review'}</a> : name}</figcaption>}
          </figure>)}
        </div>
      </section>

      <section className="section tinted" id="video-highlights" aria-labelledby="video-heading">
        <div className="wrap">
          <div className="section-title">
            <p className="eyebrow">Instagram</p>
            <h2 id="video-heading">Video highlights</h2>
          </div>
          <ul className="reel-grid">
            {instagramReels.map((id, index) => {
              const url = `https://www.instagram.com/reel/${id}/`;
              return <li className="reel-card" key={id}>
                <iframe src={`${url}embed/`} title={`Mehndi by Siddharth Instagram reel ${index + 1}`} loading="lazy" allowFullScreen />
                <a className="text-link" href={url}>Watch on Instagram<span className="sr-only"> (reel {index + 1})</span></a>
              </li>;
            })}
          </ul>
          <div className="actions">
            <a className="button outline" href={`${business.instagram}reels/`}><Camera size={18} aria-hidden="true" /> More reels on Instagram</a>
            <a className="text-link" href={business.instagram}>Follow {business.instagramHandle}</a>
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="wrap faq-grid">
          <SectionTitle eyebrow="FAQ" title="Before you book" />
          <div className="accordion">
            {questions.map(([question, answer]) => <details key={question}>
              <summary>{question}<ChevronDown size={19} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>)}
          </div>
        </div>
      </section>

      <section className="section tinted" id="contact">
        <div className="wrap split contact">
          <div>
            <SectionTitle eyebrow="Contact" title="Tell Siddharth about your event">
              <p>Include the occasion, date and venue when you enquire.</p>
            </SectionTitle>
            <address><MapPin size={21} aria-hidden="true" /><span><strong>{business.name}</strong><br />{address}</span></address>
          </div>
          <div>
            <div className="actions">
              {chat && <a className="button primary" href={chat}><MessageCircle size={18} aria-hidden="true" /> Chat on WhatsApp</a>}
              {business.phone && <a className="button outline" href={`tel:${business.phone}`}><Phone size={18} aria-hidden="true" /> Call {business.phone}</a>}
              {emailLink && <a className="button outline" href={emailLink}><Mail size={18} aria-hidden="true" /> Send email</a>}
              {business.maps && <a className="button outline" href={business.maps}><MapPin size={18} aria-hidden="true" /> Get directions</a>}
              <a className="button outline" href={business.instagram}><Camera size={18} aria-hidden="true" /> Instagram</a>
            </div>
            {chat && <Enquiry services={services} />}
          </div>
        </div>
      </section>
    </main>
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div><a className="wordmark" href="#home"><Flower /><span>Mehndi <i>By Siddharth</i></span></a><p>Bridal and occasion mehndi in Samastipur, Bihar.</p></div>
          <nav aria-label="Footer navigation"><h2>Explore</h2><a href="#about">About</a><a href="#portfolio">Portfolio</a><a href="#video-highlights">Video highlights</a><a href="#faq">FAQs</a><a href="#contact">Contact</a></nav>
          <nav aria-label="Mehndi services"><h2>Services</h2>{services.map(({ id, name }) => <a key={id} href={`#${id}`}>{name}</a>)}</nav>
          <div><h2>Find Siddharth</h2><a href={business.instagram}><Camera size={16} aria-hidden="true" /> Instagram</a>{chat && <a href={chat}><MessageCircle size={16} aria-hidden="true" /> WhatsApp</a>}<a href={business.justdial}>Reviews on Justdial</a><a href={business.weddingHub}>Dream Wedding Hub</a></div>
        </div>
        <p className="copyright">© {new Date().getFullYear()} Havop. All rights reserved.</p>
      </div>
    </footer>
    {chat && <a className="floating-chat" href={chat} aria-label="Chat on WhatsApp"><MessageCircle aria-hidden="true" /></a>}
  </>;
}
