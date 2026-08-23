import { useEffect, useMemo, useState } from "react"; /* behavior imports */
import JoinPage from "./JoinPage";

const regions = [
  "Upper West",
  "Upper East",
  "Northern",
  "North East",
  "Savannah",
  "Bono East",
  "Bono",
  "Ahafo",
  "Ashanti",
  "Western North",
  "Western",
  "Central",
  "Eastern",
  "Greater Accra",
  "Volta",
  "Oti"
];

const languages = [
  ["Dagaare", "Widely associated with Dagaaba communities in Upper West and neighboring areas."],
  ["Waali / Wali / Waale", "Associated with Wa and Wala communities around the regional capital."],
  ["Sisaala / Sissala", "Spoken by Sisaala communities, including areas around Tumu."],
  ["Birifor", "Connected to Birifor communities in Upper West and nearby regions."],
  ["Related local languages", ""]
];
//home page
const galleryPhotos = [
  { src: "/assets/photo-gallery/picnic-1.jpeg", alt: "GUWA members gathering at the 2023 community picnic" },
  { src: "/assets/photo-gallery/picnic-2.jpeg", alt: "GUWA families enjoying the 2023 community picnic" },
  { src: "/assets/photo-gallery/picnic-3.jpeg", alt: "Friends and community members at the GUWA 2023 picnic" },
  { src: "/assets/photo-gallery/picnic-4.jpeg", alt: "GUWA community members celebrating together outdoors" },
  { src: "/assets/photo-gallery/picnic-5.jpeg", alt: "A joyful moment from the GUWA 2023 picnic" },
  { src: "/assets/photo-gallery/picnic-6.jpeg", alt: "GUWA members sharing fellowship at the annual picnic" },
  { src: "/assets/photo-gallery/picnic-7.jpeg", alt: "Community spirit at the GUWA 2023 picnic" },
  { src: "/assets/photo-gallery/picnic-8.jpeg", alt: "GUWA members gathered for the 2023 picnic" },
  { src: "/assets/photo-gallery/picnic-2022-1.jpg", alt: "GUWA 2022  Picnic NJ", caption: "GUWA 2022  Picnic in New Jersey" },
  { src: "/assets/photo-gallery/picnic-2022-2.jpg", alt: "GUWA 2022  Picnic NJ", caption: "GUWA 2022  Picnic in New Jersey" },
  { src: "/assets/photo-gallery/picnic-2022-3.jpg", alt: "GUWA 2022  Picnic NJ", caption: "GUWA 2022  Picnic in New Jersey" },
  ...[
    "GUWA_NYE_2014.JPG",
    "GUWA_NYE_2014_1.JPG",
    "GUWA_NYE_2014_2.JPG",
    "GUWA_NYE_2014_4.JPG",
    "GUWA_NYE_2014_5.JPG",
    "GUWA_NYE_2014_6.JPG",
    "GUWA_NYE_2014_7.JPG",
    "GUWA_NYE_2014_8.JPG",
    "GUWA_NYE_2014_9.JPG",
    "GUWA_NYE_2014_10.JPG",
    "GUWA_NYE_2014_11.JPG",
    "GUWA_NYE_2014_12.JPG",
    "GUWA_NYE_2014_13.JPG",
    "GUWA_NYE_2014_14.JPG",
    "GUWA_NYE_2014_15.JPG",
    "GUWA_NYE_2014_17.JPG",
    "GUWA_NYE_2014_18.JPG",
    "GUWA_NYE_2014_22.JPG",
    "GUWA_NYE_2014_81.JPG"
  ].map((filename, index) => ({
    src: `/assets/photo-gallery/${filename}`,
    alt: `GUWA community members celebrating at the 2014 New Year's Eve gathering, photo ${index + 1}`
  }))
];

function Header({ activePage, setActivePage }) { /* creates the top navigation bar*/
  const navItems = ["Home", "About Us", "Photo Gallery", "Contact"]; /*top navigation bar components*/

  return (
    <header className="site-header">
      <button className="brand" type="button" onClick={() => setActivePage("Home")} aria-label="GUWA home">
        <img src="/assets/GUWA_main.png" alt="" width="50" height="50" />
        <span>
          <strong>GUWA</strong>
          <small>Ghana Upper Westerners Association</small>
        </span>
      </button>
      <nav className="nav" aria-label="Primary navigation">
        {navItems.map((item) => (
          <button key={item} className={activePage === item ? "active" : ""} type="button" onClick={() => setActivePage(item)}>
            {item}
          </button>
        ))}
      </nav>
      <button className={`nav-cta ${activePage !== "Join GUWA" ? "active" : ""}`} type="button" onClick={() => setActivePage("Join GUWA")}>
        Join GUWA
      </button>
    </header>
  );
}

function HomePage({ setActivePage }) { /* everything displayed on home page*/
  const [currentHeroPhoto, setCurrentHeroPhoto] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setCurrentHeroPhoto((current) => (current + 1) % galleryPhotos.length);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [currentHeroPhoto]);

  const heroPhoto = galleryPhotos[currentHeroPhoto];

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-media">
          <img key={heroPhoto.src} src={heroPhoto.src} alt={heroPhoto.alt} />
          <div className="hero-overlay" />
        </div>
        <div className="hero-copy">
          <p className="eyebrow">New York City Metropolitan Area</p>
          <h1 id="hero-title">Ghana Upper Westerners Association</h1>
          <p className="mission">Fostering community between people from the Upper West Region of Ghana in NYC.</p>
          <div className="hero-actions">
            <button className="button primary" type="button" onClick={() => setActivePage("Join GUWA")}>Become a Member</button>
            <button className="button secondary" type="button" onClick={() => setActivePage("About Us")}>Learn About GUWA</button>
          </div>
        </div>
      </section>
      <section className="section intro-grid" /* tells the progrma to apply css section compoentss to this specific section. space indicates element has two classes */aria-labelledby="welcome-title">   
        <div>
          <p className="eyebrow dark">Our Home Away From Home</p>
          <h2 id="welcome-title">In the NYC Metro area</h2>
        </div>
        <p>GUWA is a NYS non-profit that brings together people from Ghana&apos;s Upper West Region and the broader community for fellowship, cultural continuity, mutual aid, and civic connection throughout the New York City metropolitan area.</p>
      </section>

      <section className="section callout-grid" aria-label="Community opportunities">
        <Callout icon="👥" title="Monthly Gatherings">Fellowship meetings on the final Sunday of every month.</Callout>
        <Callout icon="🇬🇭" title="Cultural Events">Annual picnic / get together in NYC with music, dance, and traditional foods. <b>  More info on the 2026 New Years Get Together coming soon...</b>  </Callout>
        <Callout icon="D" title="Donations & Service">Crowdfunding iniatives for community support and projects connecting NYC to Upper West Ghana.</Callout>
      </section>

      <PhotoSection title="Community Moments" photos={[galleryPhotos[8], galleryPhotos[9], galleryPhotos[0]]} preview setActivePage={setActivePage} />
    </>
  );
}

function AboutPage() { /* everything displayed on the about page*/
  return (
    <>
      <PageHero eyebrow="About GUWA" title="Growing community in New York.">
        GUWA exists to connect families, individuals, and leaders from Ghana&apos;s Upper West Region across the New York City metropolitan area through fellowship and mutual support.
      </PageHero>

      <section className="section map-layout" aria-labelledby="region-title">
        <div>
          <p className="eyebrow dark">Regional Identity</p>
          <h2 id="region-title">Upper West sits in Ghana&apos;s northwest corner.</h2>
          <p>Our community carries the spirit and traditions of Ghana&apos;s Upper West Region into every gathering in New York.</p>
          <ul className="region-list" aria-label="Regions of Ghana">
            {regions.map((region) => <li key={region} className={region === "Upper West" ? "highlight" : ""}>{region}</li>)}
          </ul>
        </div>
        <figure className="map-card">
          <img src={galleryPhotos[3].src} alt={galleryPhotos[3].alt} />
          <figcaption>GUWA members celebrating community at the 2023 picnic.</figcaption>
        </figure>
      </section>

      <section className="section culture-grid" aria-labelledby="languages-title">
        <div>
          <p className="eyebrow dark">Languages & Culture</p>
          <h2 id="languages-title">Languages native to Upper West communities</h2>
          <p> The Upper West is linguistically rich. At GUWA meetings, we primarly speak Waale & Dagaare. </p>
        </div>
        <div className="language-list">
          {languages.map(([title, body]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function GalleryPage() {
  const [currentPhoto, setCurrentPhoto] = useState(0);
  const showPrevious = () => setCurrentPhoto((currentPhoto - 1 + galleryPhotos.length) % galleryPhotos.length);
  const showNext = () => setCurrentPhoto((currentPhoto + 1) % galleryPhotos.length);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setCurrentPhoto((photo) => (photo + 1) % galleryPhotos.length);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [currentPhoto]);

  return (
    <section className="section gallery-section" aria-labelledby="gallery-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow dark">2023-2014 Community Get Togethers</p>
            <h2 id="gallery-title">Our community, together</h2>
          </div>
          <span className="slide-count">{currentPhoto + 1} / {galleryPhotos.length}</span>
        </div>
        <div className="carousel">
          <img key={galleryPhotos[currentPhoto].src} src={galleryPhotos[currentPhoto].src} alt={galleryPhotos[currentPhoto].alt} />
          <button className="carousel-button previous" type="button" onClick={showPrevious} aria-label="Show previous photo">&#8592;</button>
          <button className="carousel-button next" type="button" onClick={showNext} aria-label="Show next photo">&#8594;</button>
        </div>
    </section>
  );
}

function ContactPage() { /* creates news page and gives it news data from NewsSection */
  return (
    <section className="section contact-band full-contact" aria-labelledby="contact-title">
      <div>
        <p className="eyebrow">Stay Connected</p>
        <h2 id="contact-title">Have a GUWA update, event, or photo to share?</h2>
        <p>Follow GUWA on social media for community updates, events, and photos.</p>
      </div>
      <div className="contact-actions">
        <a className="social-link" href="https://www.linkedin.com/company/ghana-upper-westerners-association" target="_blank" rel="noreferrer" aria-label="Follow GUWA on LinkedIn">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5.2 7.7H1.4V22h3.8V7.7ZM3.3 1A2.3 2.3 0 1 0 3.3 5.6 2.3 2.3 0 0 0 3.3 1ZM22.6 13.8c0-4.3-2.3-6.4-5.4-6.4a4.7 4.7 0 0 0-4.2 2.3v-2H9.2V22H13v-7.1c0-1.9.4-3.7 2.7-3.7s2.3 2.1 2.3 3.8v7h3.8l.8-8.2Z" />
          </svg>
          <span>LinkedIn</span>
        </a>
        <a className="social-link" href="https://www.instagram.com/guwa_nyc/" target="_blank" rel="noreferrer" aria-label="Follow GUWA on Instagram">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
            <circle cx="12" cy="12" r="4.4" />
            <circle className="social-icon-dot" cx="17.6" cy="6.5" r="1" />
          </svg>
          <span>Instagram</span>
        </a>
        <a className="button primary light" href="mailto:info@example.org">Contact GUWA</a>
      </div>
    </section>
  );
}

function PageHero({ eyebrow, title, children }) { // reusable components for large heading
  const id = title.replace(/\W+/g, "-").toLowerCase();
  return (
    <section className="page-hero" aria-labelledby={id}>
      <p className="eyebrow">{eyebrow}</p>
      <h1 id={id}>{title}</h1>
      <p>{children}</p>
    </section>
  );
}

function Callout({ icon, title, children }) { //resuable components for things like monthly gatherings 
  return (
    <article className="callout">
      <span className="callout-icon">{icon}</span>
      <h3>{title}</h3>
      <p>{children}</p>
    </article>
  );
}

function PhotoSection({ title, photos, preview = false, setActivePage }) {
  const id = `${title.replace(/\W+/g, "-").toLowerCase()}-title`;
  return (
    <section className="section photo-preview" aria-labelledby={id}>
      <div className="section-heading">
        <div>
          <p className="eyebrow dark">Photo Gallery</p>
          <h2 id={id}>{title}</h2>
        </div>
        {preview ? <button className="text-link" type="button" onClick={() => setActivePage("Photo Gallery")}>View all Photos</button> : null}
      </div>
      <div className="photo-grid">
        {photos.map((photo, index) => <PhotoCard key={photo.src} photo={photo} number={index + 1} />)}
      </div>
    </section>
  );
}

function PhotoCard({ photo, number }) {
  return (
    <figure className="photo-card">
      <img src={photo.src} alt={photo.alt} />
      <figcaption><span>0{number}</span> {photo.caption ?? "GUWA 2023 Picnic in Canarsie, Brooklyn"}</figcaption>
    </figure>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState("Home");

  const page = useMemo(() => {
    if (activePage === "About Us") return <AboutPage />;
    if (activePage === "Photo Gallery") return <GalleryPage />;
    if (activePage === "Join GUWA") return <JoinPage />;
    if (activePage === "Contact") return <ContactPage />;
    return <HomePage setActivePage={setActivePage} />;
  }, [activePage]);

  return (
    <>
      <Header activePage={activePage} setActivePage={setActivePage} />
      <main>{page}</main>
      <footer className="site-footer">
        <p>&copy; 2013 Ghana Upper Westerners Association</p>
        <button type="button" onClick={() => setActivePage("About Us")}>About GUWA</button>
      </footer>
    </>
  );
}
