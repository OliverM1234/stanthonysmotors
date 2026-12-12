import { useEffect, useState } from "react";
import "./styles.css";

/**
 * St. Anthony's Motors Ltd — stanthonysmotors.com
 * Design rules live in /DESIGN.md. Edit the facts in the constants below.
 */

const PHONE = "07957 449229";
const PHONE_TEL = "+447957449229";
const LANDLINE = "020 8555 9088";
const LANDLINE_TEL = "+442085559088";
const EMAIL = "anthony.motors@gmail.com";
const QUOTE_URL = "https://www.whocanfixmycar.com/garage/st-anthony's-motors";
const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=St+Anthony%27s+Motors+359+Winchelsea+Road+London+E7+0AQ";

/* Opening hours, London time. 0 = Sunday. [open, close] in 24h hours, or null when closed. */
const HOURS = [null, [9, 18], [9, 18], [9, 18], [9, 18], [9, 18], [9, 18]];
const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/* Guide prices. "Quote" means we look at the car first. */
const SERVICES = [
  { name: "MOT", detail: "Class 4 cars and Class 7 vans up to 3,500kg. Ask for a pre-MOT check if you're worried about anything.", price: "£55" },
  { name: "Servicing", detail: "Interim, full and major services to the manufacturer's schedule, with the right-spec oil for your engine and your service book stamped.", price: "from £99" },
  { name: "Diagnostics", detail: "Warning lights and faults traced properly, using dealer-level software and hands-on testing, not just a code read.", price: "from £50" },
  { name: "Air conditioning", detail: "Re-gas for older R134a and newer R1234yf systems, plus leak tests and repairs.", price: "re-gas £75" },
  { name: "Tyres, brakes and batteries", detail: "Tyres supplied and fitted, pads and discs, brake fluid changes, batteries tested and replaced.", price: "tyres from £75" },
  { name: "Clutch and gearbox", detail: "Clutch and flywheel replacement, DSG and automatic gearbox servicing.", price: "Quote" },
  { name: "Cambelts and timing chains", detail: "Belt and water pump kits on schedule, and rattling timing chains replaced before they fail.", price: "Quote" },
  { name: "Engine repair and rebuilds", detail: "Head gaskets, oil leaks and misfires, through to full engine rebuilds.", price: "from £1,200" },
  { name: "DPF and carbon cleaning", detail: "Blocked DPFs cleaned and regenerated; carbon cleaning to bring back lost power and economy.", price: "Quote" },
  { name: "ECU remapping", detail: "Professional remaps for more power and torque, or better economy on vans.", price: "Quote" },
  { name: "Bodywork and accident repair", detail: "Dents, scratches and crash damage, with help dealing with your insurer.", price: "Quote" },
  { name: "Breakdown recovery", detail: "If the car can't be driven, our recovery partners will bring it in.", price: "from £60" },
];

const MARQUES = [
  { name: "Volkswagen, Audi, SEAT and Škoda", jobs: "DSG gearbox services, cambelt and water pump kits, DPF and EGR faults, coil packs and misfires." },
  { name: "BMW and MINI", jobs: "Timing chains, oil leaks from the rocker cover and filter housing, cooling system faults, run-flat tyres." },
  { name: "Mercedes-Benz", jobs: "Service A and B, AdBlue and NOx sensor faults, brake wear sensors, suspension knocks." },
];

const OTHER_MAKES = ["Ford", "Toyota", "Vauxhall", "Nissan", "Honda", "Peugeot", "Renault", "Kia", "Hyundai", "Land Rover", "Volvo", "Mazda"];

const STEPS = [
  { title: "Call or get a quote", text: "Tell us the car and what it's doing. For MOTs and services you get a fixed price on the phone; for anything else we'll book it in for a look." },
  { title: "Drop it off, or we collect", text: "Bring it to the arch, or we can collect it from nearby. Courtesy cars are available, so ask when you book." },
  { title: "We call before any extra work", text: "If we find something else, you get a call with the price first. Nothing goes ahead without your say-so." },
  { title: "Collect and pay", text: "Pay by card or cash. Larger bills can be spread with buy now, pay later." },
];

/* Real reviews, from Who Can Fix My Car. */
const REVIEWS = [
  { name: "Michael Bailey", car: "Honda Civic", quote: "Urgently needed the mid section of my exhaust replaced and contacted Anthony through Who Can Fix My Car. He immediately sourced the part, quoted a fair price and did the work the following day. I cannot praise the service and workmanship enough. Trust is earned, and in my book this is what he has done." },
  { name: "Chris Jones", quote: "Been using these guys for over a year for both our cars and have found them to be excellent. Very knowledgeable and straight talking. I trust them to keep my cars in good condition and give me a fair price." },
  { name: "Ashraf M", quote: "Had an oil and filter change today and it was a pleasant experience. The mechanic was very friendly and professional." },
];

const FAQS = [
  { q: "Do you only work on German cars?", a: "No. German cars are what we know best, but we service and repair every make, from Fords and Toyotas to vans." },
  { q: "Will an independent service affect my warranty?", a: "No. Under UK law you can have your car serviced anywhere, as long as it's done to the manufacturer's schedule with parts of matching quality. We do exactly that and stamp your service book." },
  { q: "Can I wait while the work is done?", a: "For an MOT or a smaller job, usually yes. For bigger jobs we'll give you a time to collect, and a courtesy car if you need one." },
  { q: "Do you test vans?", a: "Yes. We do Class 7 MOTs for vans up to 3,500kg, as well as standard Class 4 MOTs for cars." },
  { q: "Can I spread the cost of a big repair?", a: "Yes. Buy now, pay later is available on larger bills. Ask when you call and we'll explain how it works." },
  { q: "Is there somewhere to park?", a: "Yes, there's space outside the arch on Winchelsea Road for dropping off and collecting." },
];

/* ---------- helpers ---------- */

function londonNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London", weekday: "short", hour: "numeric", minute: "numeric", hour12: false,
  }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t)?.value;
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, hour: Number(get("hour")) % 24 + Number(get("minute")) / 60 };
}

const fmtHour = (h) => (h === 12 ? "12pm" : h > 12 ? `${h - 12}pm` : `${h}am`);

function openStatus() {
  const { day, hour } = londonNow();
  const today = HOURS[day];
  if (today && hour >= today[0] && hour < today[1]) {
    return { open: true, text: `Open now, until ${fmtHour(today[1])}` };
  }
  if (today && hour < today[0]) return { open: false, text: `Closed now, opens ${fmtHour(today[0])} today` };
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    if (HOURS[d]) {
      return { open: false, text: `Closed now, opens ${fmtHour(HOURS[d][0])} ${i === 1 ? "tomorrow" : DAY_NAMES[d]}` };
    }
  }
  return { open: false, text: "Closed now" };
}

const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
const Icon = ({ name, size = 20 }) => {
  const paths = {
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />,
    pin: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>,
    mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 5L2 7" /></>,
    menu: <path d="M3 7h18M3 12h18M3 17h18" />,
    close: <path d="M6 6l12 12M18 6L6 18" />,
    quote: <><path d="M14 3H4v10h10V3z" /><path d="M4 13l5 8" /></>,
  };
  return <svg viewBox="0 0 24 24" width={size} height={size} {...S}>{paths[name]}</svg>;
};

/* ---------- sections ---------- */

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const links = [
    ["#services", "Services and prices"],
    ["#specialists", "German cars"],
    ["#visit", "How it works"],
    ["#reviews", "Reviews"],
    ["#find-us", "Find us"],
  ];
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="logo" href="#top" aria-label="St. Anthony's Motors, home">
          <img src="/logo-480.png" width="480" height="181" alt="St. Anthony's Motors Ltd, German car specialist" />
        </a>
        <nav id="site-nav" className={open ? "nav is-open" : "nav"} aria-label="Main">
          {links.map(([href, label]) => <a key={href} href={href} onClick={close}>{label}</a>)}
          <a className="nav-call" href={`tel:${PHONE_TEL}`} onClick={close}>Call {PHONE}</a>
        </nav>
        <a className="btn btn-primary header-call" href={`tel:${PHONE_TEL}`}>
          <Icon name="phone" size={18} /> {PHONE}
        </a>
        <button className="menu-btn" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen((o) => !o)}>
          <Icon name={open ? "close" : "menu"} size={26} />
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
    </header>
  );
}

function Hero() {
  const [status, setStatus] = useState(openStatus);
  useEffect(() => {
    const id = setInterval(() => setStatus(openStatus()), 60000);
    return () => clearInterval(id);
  }, []);
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className={status.open ? "status is-open" : "status"}>
            <span className="status-dot" aria-hidden="true" />{status.text}
          </p>
          <h1>Independent German car specialists, under the railway arches in Forest Gate.</h1>
          <p className="hero-lead">
            MOTs, servicing, diagnostics and repairs for Audi, BMW, Mercedes-Benz and Volkswagen, and every other make
            too. Straight answers, fair prices, and a phone call before any extra work.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary btn-lg" href={`tel:${PHONE_TEL}`}><Icon name="phone" /> Call {PHONE}</a>
            <a className="btn btn-secondary btn-lg" href={QUOTE_URL} target="_blank" rel="noopener noreferrer">Get a free quote online</a>
          </div>
          <p className="hero-fixed">MOT <strong>£55</strong> <span aria-hidden="true">/</span> Servicing from <strong>£99</strong> <span aria-hidden="true">/</span> Courtesy cars available</p>
        </div>

        <figure className="arch">
          <div className="arch-window">
            <img
              src="https://images.unsplash.com/photo-1632733711679-529326f6db12?auto=format&fit=crop&q=70&w=900&h=1100"
              width="900" height="1100"
              alt="A mechanic testing the wiring under the bonnet of a car"
              fetchPriority="high"
            />
          </div>
          <figcaption>359 Winchelsea Road, E7 0AQ</figcaption>
        </figure>
      </div>
    </section>
  );
}

function Credentials() {
  const items = [
    ["On Winchelsea Road since 1999", "Trading as a limited company since 2007"],
    ["173 reviews", "Rated 4.4 out of 5 on Who Can Fix My Car"],
    ["Green Flag approved", "A member of the Green Flag garage network"],
    ["Courtesy cars", "Plus collection and delivery nearby"],
  ];
  return (
    <section className="credentials" aria-label="About the garage">
      <ul className="wrap cred-list">
        {items.map(([t, s]) => <li key={t}><strong>{t}</strong><span>{s}</span></li>)}
      </ul>
    </section>
  );
}

function Services() {
  return (
    <section className="section" id="services">
      <div className="wrap split">
        <div className="split-intro">
          <h2>Services and prices</h2>
          <p>MOTs and servicing are fixed prices. For repairs we look at the car first and give you a price before we start. Nothing gets added without a phone call.</p>
          <p className="small">Guide prices for a typical car. Your exact price depends on the make, model and engine, so call for a quote on yours.</p>
          <a className="btn btn-primary" href={`tel:${PHONE_TEL}`}><Icon name="phone" size={18} /> Call for a price</a>
        </div>
        <dl className="price-board">
          {SERVICES.map((s) => (
            <div className="price-row" key={s.name}>
              <dt>{s.name}</dt>
              <dd className="price">{s.price === "Quote" ? <span className="quote">Quote</span> : s.price}</dd>
              <dd className="detail">{s.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Specialists() {
  return (
    <section className="section concrete" id="specialists">
      <div className="wrap">
        <div className="section-head">
          <h2>Why German cars come here</h2>
          <p>Anthony has spent more than 30 years working on German cars. We know the faults each engine is prone to, we have the diagnostic software the main dealers use, and we charge independent garage prices.</p>
        </div>
        <div className="marques">
          {MARQUES.map((m) => (
            <article className="marque" key={m.name}>
              <h3>{m.name}</h3>
              <p>{m.jobs}</p>
            </article>
          ))}
        </div>
        <p className="other-makes">
          <strong>Not German?</strong> We look after {OTHER_MAKES.join(", ")} and every other make, cars and vans.
        </p>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section className="section" id="visit">
      <div className="wrap">
        <div className="section-head">
          <h2>How a visit works</h2>
        </div>
        <ol className="steps">
          {STEPS.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Reviews() {
  const [lead, ...rest] = REVIEWS;
  return (
    <section className="section concrete" id="reviews">
      <div className="wrap">
        <div className="section-head row">
          <h2>What customers say</h2>
          <a className="text-link" href={QUOTE_URL} target="_blank" rel="noopener noreferrer">Read all 173 reviews on Who Can Fix My Car</a>
        </div>
        <div className="reviews">
          <blockquote className="review review-lead">
            <p>{lead.quote}</p>
            <footer>{lead.name}, {lead.car}</footer>
          </blockquote>
          <div className="review-stack">
            {rest.map((r) => (
              <blockquote className="review" key={r.name}>
                <p>{r.quote}</p>
                <footer>{r.name}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="section" id="faq">
      <div className="wrap split">
        <div className="split-intro">
          <h2>Questions people ask</h2>
          <p>Anything else, just call. If we're under a car, leave a message and we'll ring you back the same day.</p>
        </div>
        <div className="faq">
          {FAQS.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FindUs() {
  const { day } = londonNow();
  const order = [1, 2, 3, 4, 5, 6, 0];
  return (
    <section className="find" id="find-us">
      <div className="wrap find-grid">
        <div className="find-copy">
          <h2>Find us</h2>
          <address>
            St. Anthony's Motors Ltd<br />
            359 Winchelsea Road<br />
            Forest Gate, London E7 0AQ
          </address>
          <p className="directions">We're in the railway arches on Winchelsea Road, close to Wanstead Flats and a short walk from Wanstead Park station.</p>
          <a className="text-link light" href={MAPS_URL} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>

          <h3>Opening hours</h3>
          <table className="hours">
            <tbody>
              {order.map((d) => (
                <tr key={d} className={d === day ? "is-today" : undefined}>
                  <th scope="row">{DAY_NAMES[d]}{d === day && <span className="sr-only"> (today)</span>}</th>
                  <td>{HOURS[d] ? `${fmtHour(HOURS[d][0])} to ${fmtHour(HOURS[d][1])}` : "Closed"}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <ul className="contact-list">
            <li><Icon name="phone" /><a href={`tel:${PHONE_TEL}`}>{PHONE}</a> <span className="muted">mobile</span></li>
            <li><Icon name="phone" /><a href={`tel:${LANDLINE_TEL}`}>{LANDLINE}</a> <span className="muted">garage</span></li>
            <li><Icon name="mail" /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          </ul>
        </div>
        <div className="map">
          <iframe
            title="Map showing St. Anthony's Motors on Winchelsea Road, Forest Gate"
            src="https://maps.google.com/maps?q=359%20Winchelsea%20Road%2C%20London%20E7%200AQ&z=15&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <img className="footer-logo" src="/logo-480.png" width="480" height="181" alt="St. Anthony's Motors Ltd" loading="lazy" />
          <p>Independent German car specialist in Forest Gate, looking after every make.</p>
        </div>
        <nav aria-label="Footer">
          <a href="#services">Services and prices</a>
          <a href="#specialists">German cars</a>
          <a href="#reviews">Reviews</a>
          <a href="#faq">Questions</a>
          <a href="#find-us">Find us</a>
        </nav>
        <div className="socials">
          <a href="https://www.instagram.com/stanthonysmotors/" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="https://www.facebook.com/anthonysmotors.anthony" target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href="https://www.youtube.com/@anthonymotors2382" target="_blank" rel="noopener noreferrer">YouTube</a>
        </div>
      </div>
      <div className="wrap legal">
        <p>© {year} St. Anthony's Motors Ltd. Registered in England and Wales, company number 06377009.</p>
        <p>Registered office: 359 Railway Arches, Winchelsea Road, Forest Gate, London E7 0AQ.</p>
      </div>
    </footer>
  );
}

function PhoneBar() {
  return (
    <div className="phone-bar">
      <a className="btn btn-primary" href={`tel:${PHONE_TEL}`}><Icon name="phone" size={18} /> Call us</a>
      <a className="btn btn-secondary" href={QUOTE_URL} target="_blank" rel="noopener noreferrer">Get a quote</a>
    </div>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Credentials />
        <Services />
        <Specialists />
        <Visit />
        <Reviews />
        <Faq />
        <FindUs />
      </main>
      <Footer />
      <PhoneBar />
    </>
  );
}
