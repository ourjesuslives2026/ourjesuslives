import { useEffect } from 'react';
import Nav from '../components/Nav';
import Footer from '../components/Footer';

const beliefs = [
  {
    title: 'The Trinity',
    body: 'We believe in one God — Father, Son and Holy Spirit, Creator of all things.',
  },
  {
    title: 'The Lord Jesus Christ',
    body: 'We believe that the Lord Jesus Christ, the only begotten Son of God, was conceived of the Holy Spirit, born of the Virgin Mary, was crucified, died, was buried, was resurrected, ascended into heaven, and is now seated at the right hand of God the Father and is true God and true man.',
  },
  {
    title: 'The Holy Scripture',
    body: 'We believe the Bible in its entirety to be the inspired Word of God and the infallible rule of faith and conduct.',
  },
  {
    title: 'Resurrection & Eternal Life',
    body: 'We believe in the resurrection of the dead, the eternal happiness of the saved, and the eternal punishment of the lost.',
  },
  {
    title: 'Salvation & Sanctification',
    body: 'We believe in personal salvation of believers through the shed blood of Jesus Christ. We believe in sanctification through the Word of God and by the Holy Spirit, and we believe in personal holiness, purity of heart and life.',
  },
  {
    title: 'Divine Healing',
    body: 'We believe in divine healing, through faith in the name of Jesus Christ, and that healing is included in the redemption.',
  },
  {
    title: 'Water Baptism & The Holy Spirit',
    body: 'We believe in water baptism, in the baptism in the Holy Spirit as distinct from the new birth, in speaking with tongues as the Spirit of God gives utterance (Acts 2:4), in the gifts of the Spirit, and the evidence of the fruit of the Spirit.',
  },
  {
    title: 'Available to All Believers',
    body: 'We believe that all of these are available to believers.',
  },
  {
    title: 'The Second Coming',
    body: 'We believe in the Christian\'s hope — the soon-coming, personal return of the Lord Jesus Christ.',
  },
];

export default function StatementOfFaithPage() {
  useEffect(() => {
    document.body.classList.add('nav-solid', 'nav-scrolled');
    return () => document.body.classList.remove('nav-solid', 'nav-scrolled');
  }, []);

  return (
    <div className="sof">
      <Nav />

      {/* Hero */}
      <section className="sof__hero">
        <div className="container sof__hero-inner">
          <p className="sof__eyebrow">What we believe</p>
          <h1 className="sof__heading">Statement <em>of Faith</em></h1>
          <p className="sof__sub">
            Our beliefs are rooted in Scripture and the historic Christian faith.
            These convictions shape everything we do as a church family.
          </p>
        </div>
      </section>

      {/* Beliefs */}
      <section className="sof__beliefs">
        <div className="container sof__beliefs-inner">
          {beliefs.map((b, i) => (
            <article key={i} className="sof__item">
              <div className="sof__item-num">{String(i + 1).padStart(2, '0')}</div>
              <div className="sof__item-body">
                <h2 className="sof__item-title">{b.title}</h2>
                <p className="sof__item-text">{b.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="sof__cta">
        <div className="container sof__cta-inner">
          <h2 className="sof__cta-heading">Want to know <em>more?</em></h2>
          <p className="sof__cta-sub">We'd love to answer your questions and welcome you into our community.</p>
          <a href="/contact" className="btn btn--primary btn--lg">Get in Touch →</a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
