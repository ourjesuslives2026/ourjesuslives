import { useEffect, useState } from 'react';

const slides = [
  {
    src: '/assets/inheritance.jpg',
    alt: '2026 — Possessing Our Inheritance',
    pos: 'center 30%',
  },
  {
    src: '/assets/hero-church.jpg',
    alt: 'Our church family gathered in worship',
    pos: 'center bottom',
  },
];

const marqueeItems = [
  'Inheritance', 'Inheritance', 'Inheritance', 'Inheritance', 'Inheritance', 'Inheritance', 'Inheritance',
  'Inheritance', 'Inheritance', 'Inheritance', 'Inheritance', 'Inheritance', 'Inheritance', 'Inheritance',
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(null);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setPrev(current);
      setFading(true);
      setCurrent(c => (c + 1) % slides.length);
      setTimeout(() => {
        setPrev(null);
        setFading(false);
      }, 1000);
    }, 6000);
    return () => clearInterval(interval);
  }, [current]);

  const goTo = (idx) => {
    if (idx === current) return;
    setPrev(current);
    setFading(true);
    setCurrent(idx);
    setTimeout(() => { setPrev(null); setFading(false); }, 1000);
  };

  return (
    <section className="hero--full">
      {/* Background slideshow */}
      <div className="hero__bg" aria-hidden="true">
        {prev !== null && (
          <img
            key={`prev-${prev}`}
            src={slides[prev].src}
            alt=""
            className="hero__slide hero__slide--out"
            style={{ objectPosition: slides[prev].pos }}
          />
        )}
        <img
          key={`cur-${current}`}
          src={slides[current].src}
          alt={slides[current].alt}
          className={`hero__slide hero__slide--in${fading ? ' hero__slide--entering' : ''}`}
          style={{ objectPosition: slides[current].pos }}
        />
      </div>

      <div className="hero__grid-full">
        <div className="hero__copy-full">
          <h1 className="display">
            <span className="hero__heading-top">Possessing Our</span>
            <span className="hero__inherit-word">
              <img src="/assets/inheritance-text.png" alt="Inheritance" className="hero__inherit-img" />
            </span>
          </h1>
          <p className="hero__sub-full">
            Worship, prayer, teaching and fellowship across our UK branches.
            Whether you are new to church, new to the UK, or simply looking for
            a spiritual family — you are welcome here.
          </p>
        </div>

        <div className="hero__bottom">
          <div className="hero__cta-full">
            <a className="btn btn--primary btn--lg" href="#visit">Plan Your Visit <span aria-hidden="true">↗</span></a>
            <a className="btn btn--ghost btn--lg" href="#branches">Find a Branch</a>
          </div>

          <a href="/events" className="hero__events-link">
            <span className="hero__events-icon" aria-hidden="true">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" width="18" height="18">
                <rect x="3" y="4" width="14" height="14" rx="2"/>
                <path d="M3 8h14M7 2v3M13 2v3"/>
              </svg>
            </span>
            Upcoming Events
            <span className="hero__events-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      {/* Slide dots — only show when more than one slide */}
      {slides.length > 1 && (
        <div className="hero__dots" aria-label="Slideshow navigation">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`hero__dot${i === current ? ' hero__dot--active' : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      )}


      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {marqueeItems.map((item, i) => (
            <span key={i}>{item}<span className="dot"> ●</span></span>
          ))}
        </div>
      </div>
    </section>
  );
}
