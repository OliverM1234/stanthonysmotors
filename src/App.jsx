import React, { useEffect, useRef, useState } from "react";

/**
 * St Anthony's Motors — single-file website component.
 * Self-contained: all styles are injected via a <style> tag.
 *
 * IMAGES
 *  • Company logo: place your file at  public/Logo.png  (served at /Logo.png).
 *    Until it's there, the header/footer fall back to a text logo automatically.
 *  • Service / hero photos are free-to-use stock images from Unsplash
 *    (Unsplash License). Swap any URL in PHOTO below for your own garage photos.
 */

const PHONE_MOBILE = "07957 449229";
const PHONE_MOBILE_TEL = "+447957449229";
const PHONE_LAND = "020 8555 9088";
const PHONE_LAND_TEL = "+442085559088";
const EMAIL = "anthony.motors@gmail.com";
const QUOTE_URL = "https://www.whocanfixmycar.com/garage/st-anthony's-motors";

/* Your logo — drop Logo.png into the /public folder of this project. */
const LOGO = "/Logo.png";

/* Verified free Unsplash photo IDs (everything after "photo-"). */
const PHOTO = {
  heroMechanic: "1632733711679-529326f6db12", // mechanic working on car electronics
  oilService: "1487754180451-c456f719a1fc",   // topping up engine oil
  interior: "1710866380940-7e0c7aa925b0",      // car interior / dashboard
  tyre: "1553594403-528c652927f9",             // changing a wheel
  tow: "1673187139211-1e7ec3dd60ec",           // recovery truck (London)
  engineBay: "1527383418406-f85a3b146499",     // clean engine bay
  audiEngine: "1627508795178-e852bd067a72",    // Audi RS3 engine bay
};

const ph = (id, w = 800, h = 520) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=70&w=${w}&h=${h}`;

const services = [
  { t: "MOT Testing", d: "Thorough MOT testing to keep your vehicle safe and road-legal, with clear, honest advice on anything that needs attention.", i: "check", img: PHOTO.engineBay },
  { t: "Full & Interim Servicing", d: "Comprehensive checks, oil and filter changes and fluid top-ups to keep your car running smoothly and reliably.", i: "wrench", img: PHOTO.oilService },
  { t: "Engine Rebuilds", d: "Specialist engine rebuilding and repair — from head gaskets to full rebuilds, done properly and built to last.", i: "gear", img: PHOTO.audiEngine },
  { t: "Diagnostics & ECU Remapping", d: "Advanced fault-finding plus professional remapping to unlock up to 35% more power and torque from your engine.", i: "bolt", img: PHOTO.heroMechanic },
  { t: "Bodywork & Accident Claims", d: "Dent, scratch and crash repairs that restore your car — plus full, hassle-free support with your accident claim.", i: "shield", img: PHOTO.tow },
  { t: "Air Conditioning", d: "Air-con repairs, servicing and re-gas so your climate control keeps you comfortable in every season.", i: "pulse", img: PHOTO.interior },
  { t: "Engine Carbon Clean", d: "Removes carbon build-up that clogs your engine over time — protecting it from damage and restoring lost performance.", i: "clock", img: PHOTO.engineBay },
  { t: "Tyres, Brakes & Batteries", d: "Tyre changes, brake checks and battery replacement — the everyday essentials, sorted quickly and correctly.", i: "tyre", img: PHOTO.tyre },
  { t: "Breakdown Recovery", d: "5-star breakdown cover through our trusted partners to get you and your car back on the road, fast.", i: "truck", img: PHOTO.tow },
];

const reviews = [
  { n: "Chris Jones", in: "CJ", q: "Been using these guys for over a year for both our cars and have found them to be excellent. Very knowledgeable and straight talking; I trust them to keep my cars in good condition and give me a fair price." },
  { n: "Ashraf M", in: "AM", q: "Had an oil and filter change today and it was a pleasant experience. Mechanic was very friendly and professional." },
  { n: "Michael Bailey", in: "MB", q: `Urgently needed the mid section of my exhaust (Honda Civic Mk8) to be replaced and contacted Anthony through Who Can Fix My Car and he immediately sourced the required unit in addition to quoting a fair price to carry out the works the following day.

I cannot praise the service and workmanship enough and I would highly recommend Anthony to my family and friends. I will be using this company again going forward as trust is earned and in my book this is what he has done…. Thank you sir 👍🏽` },
];

/* Brands shown as logos (German specialists) + the wider make list as chips. */
const germanBrands = ["Audi", "BMW", "Mercedes-Benz", "Volkswagen", "Porsche", "MINI", "Škoda", "SEAT"];
const otherBrands = ["Ford", "Toyota", "Vauxhall", "Nissan", "Honda", "Peugeot", "Land Rover"];

/* ---------- inline icon set ---------- */
const S = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };
const Icon = ({ name, ...p }) => {
  const paths = {
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />,
    wrench: <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />,
    check: <><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></>,
    gear: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3m0 14v3M4.2 4.2l2.1 2.1m11.4 11.4l2.1 2.1M2 12h3m14 0h3M4.2 19.8l2.1-2.1m11.4-11.4l2.1-2.1" /></>,
    bolt: <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />,
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
    pulse: <path d="M22 12h-4l-3 9L9 3l-3 9H2" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    tyre: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3.5" /><path d="M12 3v4m0 10v4m9-9h-4M7 12H3" /></>,
    truck: <path d="M5 17h14M5 17a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h9l5 5v3a2 2 0 0 1-2 2M7 17a2 2 0 1 0 4 0M15 17a2 2 0 1 0 0 .01" />,
    star: <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />,
    badge: <><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></>,
    card: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></>,
    pin: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>,
    mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 5L2 7" /></>,
    tick: <path d="M20 7L9 18l-5-5" />,
    menu: <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>,
  };
  return <svg viewBox="0 0 24 24" {...S} {...p}>{paths[name]}</svg>;
};

/* ---------- simplified, monochrome car-brand marks ---------- */
const BrandMark = ({ name }) => {
  switch (name) {
    case "Audi":
      return (
        <svg className="bl-svg" viewBox="0 0 132 40" role="img" aria-label="Audi">
          <g fill="none" stroke="currentColor" strokeWidth="3.4">
            <circle cx="20" cy="20" r="15" /><circle cx="46" cy="20" r="15" />
            <circle cx="72" cy="20" r="15" /><circle cx="98" cy="20" r="15" />
          </g>
        </svg>
      );
    case "BMW":
      return (
        <svg className="bl-svg" viewBox="0 0 40 40" role="img" aria-label="BMW">
          <circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" strokeWidth="2.4" />
          <circle cx="20" cy="20" r="12" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path d="M20 8 A12 12 0 0 1 32 20 L20 20 Z" fill="currentColor" opacity="0.16" />
          <path d="M20 32 A12 12 0 0 1 8 20 L20 20 Z" fill="currentColor" opacity="0.16" />
          <line x1="20" y1="8" x2="20" y2="32" stroke="currentColor" strokeWidth="1.1" />
          <line x1="8" y1="20" x2="32" y2="20" stroke="currentColor" strokeWidth="1.1" />
        </svg>
      );
    case "Mercedes-Benz":
      return (
        <svg className="bl-svg" viewBox="0 0 40 40" role="img" aria-label="Mercedes-Benz">
          <circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" strokeWidth="2.4" />
          <g stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
            <line x1="20" y1="20" x2="20" y2="3.5" />
            <line x1="20" y1="20" x2="5.7" y2="28.2" />
            <line x1="20" y1="20" x2="34.3" y2="28.2" />
          </g>
        </svg>
      );
    case "Volkswagen":
      return (
        <svg className="bl-svg" viewBox="0 0 40 40" role="img" aria-label="Volkswagen">
          <circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" strokeWidth="2.4" />
          <g fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round">
            <path d="M11 10 L20 24 L29 10" />
            <path d="M8 15 L13.5 31 L20 21 L26.5 31 L32 15" />
          </g>
        </svg>
      );
    default:
      return <span className="bl-word">{name}</span>;
  }
};

export default function StAnthonysMotors() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const rootRef = useRef(null);
  const year = new Date().getFullYear();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const els = rootRef.current ? rootRef.current.querySelectorAll(".reveal") : [];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const close = () => setOpen(false);
  const noLogo = (e) => e.currentTarget.parentElement.classList.add("nologo");
  const hideImg = (e) => { e.currentTarget.style.visibility = "hidden"; };

  return (
    <div ref={rootRef} className="sam-root">
      <style>{CSS}</style>

      {/* HEADER */}
      <header id="top" className={scrolled ? "scrolled" : ""}>
        <div className="wrap nav">
          <a className="brand" href="#top" aria-label="St Anthony's Motors home">
            <img 
  className="logo-img" 
  src={LOGO} 
  alt="St Anthony's Motors — German Car Specialist" 
  onError={noLogo} 
  style={{ height: '90px', width: 'auto' }} // Adjust height as needed
/>
            <span className="brand-fallback">
              <span className="mark"><Icon name="wrench" stroke="#fff" /></span>
              <span><b>St Anthony's Motors</b><small>German Car Specialist</small></span>
            </span>
          </a>
          <nav className={"nav-links" + (open ? " open" : "")}>
            <a href="#services" onClick={close}>Services</a>
            <a href="#why" onClick={close}>Why Us</a>
            <a href="#brands" onClick={close}>Brands</a>
            <a href="#reviews" onClick={close}>Reviews</a>
            <a href="#contact" onClick={close}>Contact</a>
          </nav>
          <div className="nav-cta">
            <a className="nav-phone" href={`tel:${PHONE_MOBILE_TEL}`}><Icon name="phone" /> {PHONE_MOBILE}</a>
            <a className="btn btn-red" href="#contact">Book a visit</a>
            <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              <Icon name="menu" width={28} height={28} />
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">★ Trusted local garage since 2007</span>
            <h1>Reliable repairs.<br /><span className="accent">Honest</span> service. Expert care.</h1>
            <p className="lead">From MOTs and servicing to full engine rebuilds, St Anthony's Motors keeps Forest Gate moving — quality work at prices that won't break the bank.</p>
            <div className="hero-cta">
              <a className="btn btn-red" href={`tel:${PHONE_MOBILE_TEL}`}><Icon name="phone" /> Call {PHONE_MOBILE}</a>
              <a className="btn btn-ghost" href="#services">View our services</a>
            </div>
            <div className="hero-badges">
              <div className="hero-badge"><Icon name="badge" /> 30+ years' experience</div>
              <div className="hero-badge"><Icon name="star" /> 5-star rated</div>
              <div className="hero-badge"><Icon name="card" /> Buy now, pay later</div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-card">
              <img className="hero-photo" src={ph(PHOTO.heroMechanic, 1100, 840)} alt="Mechanic working on a car at St Anthony's Motors" onError={hideImg} />
            </div>
            <div className="float rating"><div><div className="stars">★★★★★</div><b>5.0</b><small>Happy customers</small></div></div>
            <div className="float years"><span className="circle">30+</span><div><b>Years</b><small>on the tools</small></div></div>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="trust">
        <div className="wrap trust-grid">
          <div className="trust-item"><b>30+</b><span>Years of experience</span></div>
          <div className="trust-item"><b>2007</b><span>Serving Forest Gate</span></div>
          <div className="trust-item"><b>5.0★</b><span>Customer rating</span></div>
          <div className="trust-item"><b>All</b><span>Makes &amp; models</span></div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services section-pad" id="services">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">What we do</span>
            <h2>Everything your car needs, under one roof</h2>
            <p>A full-service garage handling everyday maintenance and major mechanical work — always with honest advice and fair pricing.</p>
          </div>
          <div className="cards">
            {services.map((s) => (
              <div className="card reveal" key={s.t}>
                <div className="card-media">
                  <img src={ph(s.img, 800, 520)} alt={s.t} loading="lazy" decoding="async" onError={hideImg} />
                  <span className="card-media-ico"><Icon name={s.i} width={22} height={22} /></span>
                </div>
                <div className="card-body">
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY / GERMAN */}
      <section className="why section-pad" id="why">
        <div className="wrap why-grid">
          <div className="reveal">
            <span className="eyebrow">Why choose us</span>
            <h2>A garage you can actually trust</h2>
            <p className="lead">We've built our name in Forest Gate on straight-talking advice and repairs that are done right the first time. No jargon, no surprise bills — just quality work at a fair price.</p>
            {[
              { i: "star", h: "Unbeatable prices", p: "We work hard to keep every job as affordable as possible and lift the burden other garages put on your wallet." },
              { i: "tick", h: "Professionally qualified", p: "Skilled, fully-trained mechanics with decades of hands-on experience across every make and model." },
              { i: "clock", h: "Open six days a week", p: "Monday to Saturday, easy to find and easy to reach — book ahead and we'll get you seen quickly." },
              { i: "card", h: "Buy now, pay later", p: "Spread the cost of larger repairs with our flexible finance options — quality care shouldn't have to wait." },
            ].map((f) => (
              <div className="feature" key={f.h}>
                <div className="fico"><Icon name={f.i} width={22} height={22} /></div>
                <div><h4>{f.h}</h4><p>{f.p}</p></div>
              </div>
            ))}
          </div>
          <div className="german reveal">
            <div className="german-visual">
              <img src={ph(PHOTO.audiEngine, 800, 380)} alt="German performance engine" loading="lazy" decoding="async" onError={hideImg} />
            </div>
            <span className="eyebrow">Specialists</span>
            <h3>German car specialists</h3>
            <p>Advanced diagnostic and repair expertise tailored to German marques — but we're just as at home with every other make on the road.</p>
            <div className="marques">
              {["Audi", "BMW", "Volkswagen", "Mercedes-Benz", "Porsche"].map((m) => <span key={m}>{m}</span>)}
            </div>
            <p style={{ marginTop: 22, fontSize: ".95rem" }}>Also fully equipped for Toyota, Ford, Vauxhall, Nissan, Honda and all major brands.</p>
          </div>
        </div>
      </section>

      {/* BRANDS */}
      <section className="brands section-pad" id="brands">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">All makes welcome</span>
            <h2>We repair every major brand</h2>
            <p>German specialists at heart — with the tools and know-how to look after whatever you drive.</p>
          </div>
          <div className="brand-wall reveal">
            {germanBrands.map((b) => (
              <div className="brand-logo" key={b} title={b}><BrandMark name={b} /></div>
            ))}
          </div>
          <div className="brand-chips reveal">
            {otherBrands.map((b) => <span key={b}>{b}</span>)}
            <span className="all">+ All makes</span>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="reviews section-pad" id="reviews">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">★★★★★ Reviews</span>
            <h2>What our customers say</h2>
            <p>Local drivers keep coming back — and telling their friends.</p>
          </div>
          <div className="review-grid">
            {reviews.map((r) => (
              <div className="review reveal" key={r.n}>
                <div className="stars">★★★★★</div>
                <p>"{r.q}"</p>
                <div className="who"><span className="av">{r.in}</span><div><b>{r.n}</b><small>Verified customer</small></div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINANCE */}
      <section className="finance">
        <div className="wrap finance-in">
          <div>
            <h3>Spread the cost with Buy Now, Pay Later</h3>
            <p>Unexpected repair or a big service on the horizon? Split it into manageable payments and keep your car — and your budget — in good health.</p>
          </div>
          <a className="btn btn-outline-white" href={`tel:${PHONE_MOBILE_TEL}`}>Ask about finance</a>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact section-pad" id="contact">
        <div className="wrap contact-grid">
          <div className="contact-info reveal">
            <span className="eyebrow">Get in touch</span>
            <h2>Book your visit today</h2>
            <p className="lead">Pop in, call us or drop us an email. We recommend booking ahead so we can get you seen as quickly as possible.</p>

            <div className="info-row"><div className="iico"><Icon name="pin" width={22} height={22} /></div>
              <div><h4>Visit us</h4><p>359 Winchelsea Road, Forest Gate,<br />London, E7 0AQ</p></div></div>
            <div className="info-row"><div className="iico"><Icon name="phone" width={22} height={22} /></div>
              <div><h4>Call us</h4><a href={`tel:${PHONE_MOBILE_TEL}`}>{PHONE_MOBILE}</a> &nbsp;·&nbsp; <a href={`tel:${PHONE_LAND_TEL}`}>{PHONE_LAND}</a></div></div>
            <div className="info-row"><div className="iico"><Icon name="mail" width={22} height={22} /></div>
              <div><h4>Email us</h4><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div></div>
            <div className="info-row"><div className="iico"><Icon name="clock" width={22} height={22} /></div>
              <div><h4>Opening hours</h4><p>Monday – Saturday: 8:00am – 5:30pm<br />Sunday: Closed</p></div></div>

            <div className="contact-cta">
              <a className="btn btn-red" href={`tel:${PHONE_MOBILE_TEL}`}>Call now</a>
              <a className="btn btn-navy" href={QUOTE_URL} target="_blank" rel="noopener noreferrer">Get a free quote</a>
            </div>
          </div>

          <div className="map reveal">
            <iframe title="St Anthony's Motors location map"
              src="https://maps.google.com/maps?q=359%20Winchelsea%20Road%2C%20London%20E7%200AQ&t=&z=15&ie=UTF8&iwloc=&output=embed"
              loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="wrap foot-grid foot">
          <div>
            <a className="brand foot-brand" href="#top">
              <img className="foot-logo" src={LOGO} alt="St Anthony's Motors — German Car Specialist" onError={noLogo} />
              <span className="brand-fallback">
                <span className="mark"><Icon name="wrench" stroke="#fff" /></span>
                <span><b>St Anthony's Motors</b><small>German Car Specialist</small></span>
              </span>
            </a>
            <p className="desc">Your trusted neighbourhood garage since 2007. Reliable repairs, honest service and expert care for every make and model.</p>
            <div className="socials">
              <a href="https://www.instagram.com/stanthonysmotors/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg viewBox="0 0 24 24" {...S}><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><line x1="17.5" y1="6.5" x2="17.5" y2="6.5" /></svg></a>
              <a href="https://www.facebook.com/anthonysmotors.anthony" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg></a>
              <a href="https://www.youtube.com/@anthonymotors2382" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><svg viewBox="0 0 24 24" {...S}><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-2C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.41 19c1.71.46 8.59.46 8.59.46s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" /><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" stroke="none" /></svg></a>
            </div>
          </div>
          <div>
            <h5>Services</h5>
            <ul>
              <li><a href="#services">MOT testing</a></li>
              <li><a href="#services">Servicing</a></li>
              <li><a href="#services">Engine rebuilds</a></li>
              <li><a href="#services">Diagnostics &amp; remapping</a></li>
              <li><a href="#services">Bodywork &amp; claims</a></li>
            </ul>
          </div>
          <div>
            <h5>Company</h5>
            <ul>
              <li><a href="#why">Why choose us</a></li>
              <li><a href="#brands">Brands we service</a></li>
              <li><a href="#reviews">Reviews</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href={QUOTE_URL} target="_blank" rel="noopener noreferrer">Get a quote</a></li>
            </ul>
          </div>
          <div className="foot-contact">
            <h5>Contact</h5>
            <div><b>Address</b>359 Winchelsea Road,<br />Forest Gate, London, E7 0AQ</div>
            <div><b>Phone</b>{PHONE_MOBILE}<br />{PHONE_LAND}</div>
            <div><b>Email</b>{EMAIL}</div>
            <div><b>Hours</b>Mon–Sat: 8:00am – 5:30pm</div>
          </div>
        </div>
        <div className="wrap foot-bottom">
          <p>© {year} St Anthony's Motors LTD. All rights reserved.</p>
          <p>359 Winchelsea Road, London E7 0AQ</p>
        </div>
      </footer>

      <a className="fab" href={`tel:${PHONE_MOBILE_TEL}`} aria-label="Call St Anthony's Motors"><Icon name="phone" width={26} height={26} /></a>
    </div>
  );
}

/* ============================ STYLES ============================ */
const CSS = `
.sam-root{
  --ink:#0f2540;--navy:#103c66;--blue:#1b6ef3;--blue-dark:#1457c8;--red:#e23744;--red-dark:#c81f2d;
  --bg:#ffffff;--soft:#f4f7fb;--muted:#5c6b7a;--line:#e5ebf2;--star:#ffb400;
  --shadow:0 10px 30px rgba(16,60,102,.10);--shadow-sm:0 4px 14px rgba(16,60,102,.08);--radius:16px;--max:1200px;
  font-family:"Inter",system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;
  color:var(--ink);background:var(--bg);line-height:1.6;-webkit-font-smoothing:antialiased;
}
.sam-root *{box-sizing:border-box;}
.sam-root h1,.sam-root h2,.sam-root h3,.sam-root h4,.sam-root h5{font-family:"Poppins",system-ui,sans-serif;line-height:1.15;margin:0;color:var(--ink);}
.sam-root p{margin:0;}
.sam-root a{color:inherit;text-decoration:none;}
.sam-root img{max-width:100%;display:block;}
.sam-root section{position:relative;}
.sam-root .wrap{max-width:var(--max);margin:0 auto;padding:0 28px;}
.sam-root .eyebrow{display:inline-flex;align-items:center;gap:8px;font-weight:600;font-size:.8rem;letter-spacing:.09em;text-transform:uppercase;color:var(--blue);background:rgba(27,110,243,.09);padding:7px 14px;border-radius:999px;}
.sam-root .btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;font-weight:600;font-size:1rem;padding:14px 26px;border-radius:12px;cursor:pointer;border:2px solid transparent;transition:.18s ease;white-space:nowrap;}
.sam-root .btn svg{width:18px;height:18px;}
.sam-root .btn-red{background:var(--red);color:#fff;box-shadow:0 8px 20px rgba(226,55,68,.28);}
.sam-root .btn-red:hover{background:var(--red-dark);transform:translateY(-2px);}
.sam-root .btn-navy{background:var(--navy);color:#fff;}
.sam-root .btn-navy:hover{background:#0c2f52;transform:translateY(-2px);}
.sam-root .btn-ghost{background:#fff;color:var(--navy);border-color:var(--line);}
.sam-root .btn-ghost:hover{border-color:var(--blue);color:var(--blue);}
.sam-root .btn-outline-white{background:transparent;color:#fff;border-color:rgba(255,255,255,.5);}
.sam-root .btn-outline-white:hover{background:#fff;color:var(--navy);}
.sam-root .section-pad{padding:84px 0;}
.sam-root .sec-head{max-width:640px;margin:0 auto 52px;text-align:center;}
.sam-root .sec-head h2{font-size:clamp(1.7rem,3.4vw,2.5rem);margin:16px 0 12px;}
.sam-root .sec-head p{color:var(--muted);font-size:1.06rem;}

/* header */
.sam-root header{position:sticky;top:0;z-index:60;background:rgba(255,255,255,.92);backdrop-filter:blur(10px);border-bottom:1px solid transparent;transition:.25s;}
.sam-root header.scrolled{border-bottom-color:var(--line);box-shadow:0 6px 18px rgba(16,60,102,.06);}
.sam-root .nav{display:flex;align-items:center;justify-content:space-between;height:82px;gap:18px;}
.sam-root .brand{display:flex;align-items:center;gap:12px;}
.sam-root .brand .logo-img{height:52px;width:auto;display:block;}
.sam-root .brand .brand-fallback{display:none;align-items:center;gap:12px;}
.sam-root .brand.nologo .logo-img{display:none;}
.sam-root .brand.nologo .brand-fallback{display:flex;}
.sam-root .brand .mark{width:44px;height:44px;border-radius:11px;flex:none;background:linear-gradient(135deg,var(--navy),var(--blue));display:grid;place-items:center;box-shadow:var(--shadow-sm);}
.sam-root .brand .mark svg{width:26px;height:26px;}
.sam-root .brand b{font-family:"Poppins";font-weight:700;font-size:1.12rem;letter-spacing:-.01em;line-height:1.05;display:block;color:var(--ink);}
.sam-root .brand small{display:block;font-size:.72rem;color:var(--muted);letter-spacing:.13em;text-transform:uppercase;}
.sam-root .nav-links{display:flex;align-items:center;gap:28px;}
.sam-root .nav-links a{font-weight:500;color:var(--ink);font-size:.98rem;transition:.15s;}
.sam-root .nav-links a:hover{color:var(--blue);}
.sam-root .nav-cta{display:flex;align-items:center;gap:16px;}
.sam-root .nav-phone{display:flex;align-items:center;gap:9px;font-weight:600;color:var(--navy);}
.sam-root .nav-phone svg{width:18px;height:18px;color:var(--red);}
.sam-root .burger{display:none;background:none;border:0;cursor:pointer;padding:8px;color:var(--ink);}

/* hero */
.sam-root .hero{background:radial-gradient(1100px 500px at 88% -8%,rgba(27,110,243,.10),transparent 60%),radial-gradient(760px 460px at -6% 108%,rgba(226,55,68,.08),transparent 62%),linear-gradient(180deg,#fbfdff,#f2f7fd);overflow:hidden;}
.sam-root .hero-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:52px;align-items:center;padding:78px 0 84px;}
.sam-root .hero h1{font-size:clamp(2.1rem,4.7vw,3.5rem);font-weight:800;letter-spacing:-.02em;margin:20px 0 18px;}
.sam-root .hero h1 .accent{color:var(--red);}
.sam-root .hero .lead{font-size:1.16rem;color:#3a4a5c;max-width:520px;margin-bottom:30px;}
.sam-root .hero-cta{display:flex;flex-wrap:wrap;gap:14px;margin-bottom:30px;}
.sam-root .hero-badges{display:flex;flex-wrap:wrap;gap:12px 26px;}
.sam-root .hero-badge{display:flex;align-items:center;gap:9px;font-weight:500;color:var(--navy);font-size:.95rem;}
.sam-root .hero-badge svg{width:20px;height:20px;color:var(--blue);flex:none;}
.sam-root .hero-visual{position:relative;}
.sam-root .hero-card{background:linear-gradient(135deg,#e7effb,#dbe7f6);border:1px solid var(--line);border-radius:22px;box-shadow:var(--shadow);position:relative;overflow:hidden;aspect-ratio:4/3.05;}
.sam-root .hero-photo{width:100%;height:100%;object-fit:cover;display:block;}
.sam-root .float{position:absolute;background:#fff;border:1px solid var(--line);border-radius:14px;box-shadow:var(--shadow);padding:12px 16px;display:flex;align-items:center;gap:11px;z-index:3;}
.sam-root .float.rating{top:16px;right:-10px;}
.sam-root .float.rating .stars{color:var(--star);font-size:.95rem;letter-spacing:1px;}
.sam-root .float.rating b{font-family:"Poppins";display:block;font-size:1.02rem;line-height:1;}
.sam-root .float.rating small{color:var(--muted);font-size:.76rem;}
.sam-root .float.years{bottom:18px;left:-12px;}
.sam-root .float.years .circle{width:40px;height:40px;border-radius:10px;background:rgba(27,110,243,.12);color:var(--blue);display:grid;place-items:center;font-family:"Poppins";font-weight:800;flex:none;}
.sam-root .float.years b{font-family:"Poppins";display:block;font-size:.98rem;line-height:1;}
.sam-root .float.years small{color:var(--muted);font-size:.76rem;}

/* trust */
.sam-root .trust{background:var(--navy);color:#fff;}
.sam-root .trust-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;padding:34px 0;}
.sam-root .trust-item{text-align:center;padding:6px 10px;}
.sam-root .trust-item b{font-family:"Poppins";font-weight:800;font-size:1.8rem;display:block;color:#fff;}
.sam-root .trust-item span{color:#b9cbe0;font-size:.92rem;}
.sam-root .trust-item + .trust-item{border-left:1px solid rgba(255,255,255,.12);}

/* services */
.sam-root .cards{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;}
.sam-root .card{background:#fff;border:1px solid var(--line);border-radius:var(--radius);overflow:hidden;display:flex;flex-direction:column;transition:.2s ease;}
.sam-root .card:hover{transform:translateY(-6px);box-shadow:var(--shadow);border-color:#d4e0ef;}
.sam-root .card-media{position:relative;height:190px;background:linear-gradient(135deg,var(--navy),var(--blue));overflow:hidden;}
.sam-root .card-media img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:.4s ease;}
.sam-root .card:hover .card-media img{transform:scale(1.05);}
.sam-root .card-media::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(15,37,64,0) 45%,rgba(15,37,64,.5));}
.sam-root .card-media-ico{position:absolute;left:16px;bottom:14px;z-index:2;width:46px;height:46px;border-radius:12px;display:grid;place-items:center;background:rgba(255,255,255,.94);color:var(--navy);box-shadow:var(--shadow-sm);}
.sam-root .card:nth-child(3n+2) .card-media{background:linear-gradient(135deg,var(--red),#f0574f);}
.sam-root .card:nth-child(3n+2) .card-media-ico{color:var(--red);}
.sam-root .card:nth-child(3n) .card-media{background:linear-gradient(135deg,#0c2f52,var(--blue));}
.sam-root .card-body{padding:22px 24px 28px;}
.sam-root .card h3{font-size:1.16rem;margin-bottom:9px;}
.sam-root .card p{color:var(--muted);font-size:.97rem;}

/* why / german */
.sam-root .why{background:var(--soft);}
.sam-root .why-grid{display:grid;grid-template-columns:1fr 1fr;gap:52px;align-items:center;}
.sam-root .why h2{font-size:clamp(1.7rem,3.4vw,2.4rem);margin:14px 0 16px;}
.sam-root .why .lead{color:var(--muted);font-size:1.06rem;margin-bottom:26px;}
.sam-root .feature{display:flex;gap:15px;margin-bottom:20px;}
.sam-root .feature .fico{width:44px;height:44px;border-radius:11px;flex:none;display:grid;place-items:center;background:#fff;border:1px solid var(--line);color:var(--blue);box-shadow:var(--shadow-sm);}
.sam-root .feature h4{font-size:1.05rem;margin-bottom:3px;}
.sam-root .feature p{color:var(--muted);font-size:.95rem;}
.sam-root .german{background:linear-gradient(160deg,var(--navy),#0c2f52);color:#fff;border-radius:20px;padding:26px 30px 34px;box-shadow:var(--shadow);position:relative;overflow:hidden;}
.sam-root .german::after{content:"";position:absolute;right:-60px;bottom:-60px;width:220px;height:220px;border-radius:50%;background:rgba(27,110,243,.25);filter:blur(10px);}
.sam-root .german-visual{position:relative;z-index:1;border-radius:14px;overflow:hidden;margin-bottom:22px;border:1px solid rgba(255,255,255,.16);}
.sam-root .german-visual img{width:100%;height:180px;object-fit:cover;display:block;}
.sam-root .german .eyebrow{background:rgba(255,255,255,.14);color:#cfe0ff;position:relative;}
.sam-root .german h3{color:#fff;font-size:1.6rem;margin:16px 0 12px;position:relative;}
.sam-root .german p{color:#c8d6e8;position:relative;margin-bottom:22px;}
.sam-root .german .marques{display:flex;flex-wrap:wrap;gap:10px;position:relative;}
.sam-root .german .marques span{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);padding:8px 15px;border-radius:10px;font-weight:600;font-size:.92rem;}

/* brands */
.sam-root .brands{background:#fff;}
.sam-root .brand-wall{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;max-width:920px;margin:0 auto 30px;}
.sam-root .brand-logo{display:flex;align-items:center;justify-content:center;height:92px;padding:14px;background:#fff;border:1px solid var(--line);border-radius:14px;color:#7f8ea0;transition:.18s ease;}
.sam-root .brand-logo:hover{color:var(--navy);border-color:#cfe0ff;box-shadow:var(--shadow-sm);transform:translateY(-3px);}
.sam-root .brand-logo .bl-svg{height:34px;width:auto;}
.sam-root .brand-logo .bl-word{font-family:"Poppins";font-weight:800;letter-spacing:.14em;font-size:1.15rem;}
.sam-root .brand-chips{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;max-width:840px;margin:0 auto;}
.sam-root .brand-chips span{border:1px solid var(--line);background:var(--soft);border-radius:999px;padding:10px 20px;font-weight:600;color:var(--navy);font-size:.98rem;transition:.16s;}
.sam-root .brand-chips span:hover{background:#fff;border-color:var(--blue);color:var(--blue);box-shadow:var(--shadow-sm);}
.sam-root .brand-chips .all{background:var(--navy);color:#fff;border-color:var(--navy);}

/* reviews */
.sam-root .reviews{background:var(--soft);}
.sam-root .review-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;}
.sam-root .review{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:28px;box-shadow:var(--shadow-sm);}
.sam-root .review .stars{color:var(--star);letter-spacing:2px;font-size:1.05rem;margin-bottom:14px;}
.sam-root .review p{font-size:1rem;color:#33414f;margin-bottom:20px;}
.sam-root .review .who{display:flex;align-items:center;gap:12px;}
.sam-root .review .av{width:44px;height:44px;border-radius:50%;flex:none;display:grid;place-items:center;font-family:"Poppins";font-weight:700;color:#fff;background:linear-gradient(135deg,var(--blue),var(--navy));}
.sam-root .review .who b{font-family:"Poppins";font-size:.98rem;}
.sam-root .review .who small{color:var(--muted);display:block;font-size:.82rem;}

/* finance */
.sam-root .finance{background:linear-gradient(120deg,var(--red),#f0574f);color:#fff;}
.sam-root .finance-in{display:flex;align-items:center;justify-content:space-between;gap:30px;flex-wrap:wrap;padding:44px 0;}
.sam-root .finance h3{color:#fff;font-size:1.7rem;margin-bottom:6px;}
.sam-root .finance p{color:#ffe4e2;font-size:1.05rem;max-width:560px;}

/* contact */
.sam-root .contact-grid{display:grid;grid-template-columns:1fr 1.05fr;gap:44px;align-items:stretch;}
.sam-root .contact-info h2{font-size:clamp(1.7rem,3.4vw,2.4rem);margin:14px 0 14px;}
.sam-root .contact-info .lead{color:var(--muted);margin-bottom:26px;font-size:1.05rem;}
.sam-root .info-row{display:flex;gap:15px;margin-bottom:20px;align-items:flex-start;}
.sam-root .info-row .iico{width:46px;height:46px;border-radius:12px;flex:none;display:grid;place-items:center;background:var(--soft);color:var(--blue);border:1px solid var(--line);}
.sam-root .info-row h4{font-size:.82rem;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);margin-bottom:3px;font-family:"Inter";font-weight:600;}
.sam-root .info-row a,.sam-root .info-row p{font-weight:500;color:var(--ink);font-size:1.04rem;}
.sam-root .info-row a:hover{color:var(--blue);}
.sam-root .contact-cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px;}
.sam-root .map{border-radius:var(--radius);overflow:hidden;border:1px solid var(--line);box-shadow:var(--shadow-sm);min-height:440px;}
.sam-root .map iframe{width:100%;height:100%;min-height:440px;border:0;display:block;}

/* footer */
.sam-root footer{background:var(--ink);color:#c7d3e0;}
.sam-root .foot-grid{display:grid;grid-template-columns:1.6fr 1fr 1fr 1.2fr;gap:38px;padding:64px 0 40px;}
.sam-root .foot-brand{margin-bottom:4px;}
.sam-root .foot-logo{height:66px;width:auto;display:block;}
.sam-root .foot .brand-fallback b{color:#fff;}
.sam-root .foot .brand-fallback small{color:#8ea3ba;}
.sam-root .foot p.desc{margin-top:16px;color:#93a5b9;font-size:.95rem;max-width:300px;}
.sam-root .foot h5{color:#fff;font-family:"Poppins";font-weight:600;font-size:1rem;margin:0 0 16px;}
.sam-root .foot ul{list-style:none;padding:0;margin:0;}
.sam-root .foot ul li{margin-bottom:11px;}
.sam-root .foot ul a{color:#a9bacd;font-size:.95rem;transition:.15s;}
.sam-root .foot ul a:hover{color:#fff;}
.sam-root .foot-contact div{margin-bottom:12px;font-size:.95rem;color:#a9bacd;}
.sam-root .foot-contact b{color:#fff;display:block;font-family:"Poppins";font-weight:600;font-size:.8rem;text-transform:uppercase;letter-spacing:.07em;margin-bottom:2px;}
.sam-root .socials{display:flex;gap:10px;margin-top:18px;}
.sam-root .socials a{width:40px;height:40px;border-radius:10px;display:grid;place-items:center;background:rgba(255,255,255,.07);color:#c7d3e0;transition:.18s;}
.sam-root .socials a:hover{background:var(--blue);color:#fff;transform:translateY(-2px);}
.sam-root .socials svg{width:19px;height:19px;}
.sam-root .foot-bottom{border-top:1px solid rgba(255,255,255,.1);padding:20px 0;display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;}
.sam-root .foot-bottom p{font-size:.88rem;color:#8ea3ba;}

/* misc */
.sam-root .fab{position:fixed;right:18px;bottom:18px;z-index:70;display:none;width:58px;height:58px;border-radius:50%;background:var(--red);color:#fff;place-items:center;box-shadow:0 12px 26px rgba(226,55,68,.45);}
.sam-root .fab svg{width:26px;height:26px;}
.sam-root .reveal{opacity:0;transform:translateY(22px);transition:.6s cubic-bezier(.2,.7,.2,1);}
.sam-root .reveal.in{opacity:1;transform:none;}

@media (max-width:960px){
  .sam-root .hero-grid{grid-template-columns:1fr;gap:40px;padding:54px 0 62px;}
  .sam-root .hero-visual{max-width:520px;margin:0 auto;width:100%;}
  .sam-root .cards,.sam-root .review-grid{grid-template-columns:repeat(2,1fr);}
  .sam-root .why-grid,.sam-root .contact-grid{grid-template-columns:1fr;gap:38px;}
  .sam-root .trust-grid{grid-template-columns:repeat(2,1fr);gap:26px 12px;}
  .sam-root .trust-item:nth-child(3){border-left:0;}
  .sam-root .brand-wall{grid-template-columns:repeat(3,1fr);}
  .sam-root .foot-grid{grid-template-columns:1fr 1fr;gap:30px;}
}
@media (max-width:760px){
  .sam-root .nav-links,.sam-root .nav-phone{display:none;}
  .sam-root .burger{display:block;}
  .sam-root .nav-links.open{display:flex;flex-direction:column;align-items:flex-start;gap:4px;position:absolute;top:82px;left:0;right:0;background:#fff;border-bottom:1px solid var(--line);box-shadow:var(--shadow);padding:12px 28px 20px;}
  .sam-root .nav-links.open a{padding:11px 0;width:100%;border-bottom:1px solid var(--soft);}
  .sam-root .fab{display:grid;}
  .sam-root .section-pad{padding:60px 0;}
  .sam-root .cards,.sam-root .review-grid{grid-template-columns:1fr;}
  .sam-root .brand-wall{grid-template-columns:repeat(2,1fr);}
  .sam-root .finance-in{flex-direction:column;text-align:center;align-items:center;}
  .sam-root .trust-item + .trust-item{border-left:0;}
}
@media (max-width:430px){
  .sam-root .foot-grid{grid-template-columns:1fr;}
  .sam-root .trust-grid{grid-template-columns:1fr 1fr;}
  .sam-root .brand-wall{grid-template-columns:1fr 1fr;}
}
`;
