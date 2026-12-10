'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Flower } from './visual';

export default function Header({ bookingLink, hasReviews }) {
  const [open, setOpen] = useState(false);
  const links = [['Home', 'home'], ['About', 'about'], ['Services', 'services'], ['Portfolio', 'portfolio'], ['Reviews', hasReviews ? 'reviews' : 'review-profile'], ['Contact', 'contact']];

  return <header className="site-header" onKeyDown={(event) => {
    if (open && event.key === 'Escape') {
      setOpen(false);
      document.getElementById('menu-toggle')?.focus();
    }
  }}>
    <div className="wrap header-inner">
      <a className="wordmark" href="#home" onClick={() => setOpen(false)}><Flower /> <span>Mehndi <i>By Siddharth</i></span></a>
      <button type="button" className="menu-toggle" id="menu-toggle" aria-controls="site-nav" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <nav id="site-nav" aria-label="Main navigation" className={open ? 'nav open' : 'nav'}>
        {links.map(([label, id]) => <a href={`#${id}`} key={id} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="button primary small" href={bookingLink} onClick={() => setOpen(false)}>Book now</a>
      </nav>
    </div>
  </header>;
}
