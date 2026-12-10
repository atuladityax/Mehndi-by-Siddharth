'use client';

import { defaultMessage, whatsappLink } from '../../utils/contact';

export default function Enquiry({ services }) {
  function submit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const message = [defaultMessage, ...['Name', 'Event date', 'Event location', 'Service', 'Additional requirements']
      .filter((label) => fields.get(label)?.trim())
      .map((label) => `${label}: ${fields.get(label).trim()}`)].join('\n');
    window.location.assign(whatsappLink(message));
  }

  return <form className="enquiry" onSubmit={submit}>
    <label>Your name<input name="Name" autoComplete="name" required /></label>
    <label>Event date<input name="Event date" type="date" required /></label>
    <label>Event location<input name="Event location" required /></label>
    <label>Service<select name="Service" required defaultValue=""><option value="" disabled>Choose a service</option>{services.map((service) => <option key={service.id}>{service.name}</option>)}</select></label>
    <label className="wide">Additional requirements<textarea name="Additional requirements" rows="3" /></label>
    <button className="button primary" type="submit">Continue to WhatsApp</button>
  </form>;
}
