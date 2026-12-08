import { useState } from 'react';
import { Phone, Mail, MapPin, Plus } from 'lucide-react';
import { hotel, faqs } from '../data/hotel';
import { waLink } from '../lib/utils';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import WhatsAppIcon from './WhatsAppIcon';

export default function Contact() {
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const msg = [
      'Assalam o Alaikum! 👋',
      '',
      '*📩 WEBSITE ENQUIRY*',
      `👤 *Name:* ${form.name}`,
      `📞 *Phone:* ${form.phone}`,
      '',
      `💬 ${form.message}`,
      '',
      '_Sent from the hotel website_',
    ].join('\n');
    window.open(waLink(msg), '_blank', 'noopener');
  };

  return (
    <section className="section contact jaali" id="contact">
      <div className="container">
        <SectionHeading eyebrow="Get In Touch" title="We’re Here to Help" />
        <div className="contact-grid">
          <Reveal className="contact-card">
            <h3>Contact Us</h3>
            <a href={hotel.phoneHref} className="contact-row"><Phone size={18} /> {hotel.phone}</a>
            <a href={hotel.mobileHref} className="contact-row"><Phone size={18} /> {hotel.mobile} (Call / WhatsApp)</a>
            <a href={waLink()} target="_blank" rel="noopener" className="contact-row"><WhatsAppIcon size={18} /> Chat on WhatsApp</a>
            <a href={`mailto:${hotel.email}`} className="contact-row"><Mail size={18} /> {hotel.email}</a>
            <p className="contact-row"><MapPin size={18} /> {hotel.address}</p>

            <form className="contact-form" onSubmit={submit}>
              <input placeholder="Your name" value={form.name} onChange={set('name')} required />
              <input placeholder="Phone number" type="tel" value={form.phone} onChange={set('phone')} required />
              <textarea placeholder="How can we help?" rows={4} value={form.message} onChange={set('message')} required />
              <button className="btn btn-primary" type="submit"><WhatsAppIcon size={18} /> Send via WhatsApp</button>
            </form>
          </Reveal>

          <Reveal delay={120} className="faq">
            <h3>Frequently Asked</h3>
            {faqs.map((f, i) => (
              <div key={f.q} className={`faq-item ${openFaq === i ? 'is-open' : ''}`}>
                <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}>
                  {f.q} <Plus size={18} />
                </button>
                <div className="faq-answer"><p>{f.a}</p></div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
