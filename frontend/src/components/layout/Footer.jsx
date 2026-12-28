// Header aur footer ek hi module ID se feature ka sahi section kholte hain.
import { ArrowUp, ArrowUpRight, Globe, Mail } from 'lucide-react';
import { modules } from '../../config/featureLinks';
import { email, phone, hours, address, socials } from '../../config/contactDetails';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-foot" id="site-footer">
      <div className="foot-main">
        <div>
          <a className="foot-brand" href="/">
            StayMatrix
          </a>
          <p>
            One place for reservations, room care and billing, from check-in to checkout
          </p>
          <a className="button button-mint demo-link" href="/contact?type=demo#enquiry">
            Book a Demo <ArrowUpRight size={17} />
          </a>
        </div>
        <nav aria-label="Quick links">
          <h2>Quick links</h2>
          {['Platform', 'Features', 'Solutions', 'FAQ', 'Contact'].map((title) => (
            <a key={title} href={'/' + title.toLowerCase()}>
              {title}
            </a>
          ))}
        </nav>
        <nav aria-label="Product features">
          <h2>Product features</h2>
          {modules.map(({ id, title }) => (
            <a key={id} href={'/features?module=' + id}>
              {title}
            </a>
          ))}
        </nav>
        <div>
          <h2>Contact</h2>
          <a href="/contact#enquiry">Send an enquiry <ArrowUpRight size={17} /></a>
          <a href="mailto:info.gemnatrixo@gmail.com"><Mail size={17} /> info.gemnatrixo@gmail.com</a>
          <a href="http://genmatrixo.co/"><Globe size={17} /> http://genmatrixo.co/</a>
          {email && email !== 'info.gemnatrixo@gmail.com' && <a href={'mailto:' + email}>{email}</a>}
          {phone && <a href={'tel:' + phone.replace(/[^+0-9]/g, '')}>{phone}</a>}
          {address && <p>{address}</p>}
          {hours && <p>{hours}</p>}
          {socials.map(([name, url]) => (
            <a key={name} href={url}>
              {name} <ArrowUpRight size={17} />
            </a>
          ))}
        </div>
      </div>
      <div className="foot-base">
        <span>© {new Date().getFullYear()} StayMatrix · All rights reserved</span>
        {import.meta.env.VITE_PRIVACY_URL && (
          <a href={import.meta.env.VITE_PRIVACY_URL}>Privacy Policy</a>
        )}
        {import.meta.env.VITE_TERMS_URL && <a href={import.meta.env.VITE_TERMS_URL}>Terms</a>}
        <a href="#">Back to top <ArrowUp size={16} /></a>
      </div>
    </footer>
  );
}
