import { useEffect } from 'react';
import Nav from '../components/Nav';
import Footer from '../components/Footer';

const beliefs = [
  {
    title: 'The Holy Scripture',
    body: 'We believe the Bible — both Old and New Testaments — is the inspired, infallible, and authoritative Word of God. It is the supreme and final authority in all matters of faith and conduct.',
  },
  {
    title: 'The Trinity',
    body: 'We believe in one God, eternally existing in three persons: Father, Son, and Holy Spirit. Each person is fully God, co-equal and co-eternal, distinct yet one in essence and purpose.',
  },
  {
    title: 'Jesus Christ',
    body: 'We believe in the deity and humanity of Jesus Christ — that He was conceived by the Holy Spirit, born of the Virgin Mary, lived a sinless life, died on the cross as an atoning sacrifice for our sins, rose bodily from the dead, and ascended to the right hand of the Father.',
  },
  {
    title: 'Salvation',
    body: 'We believe that salvation is by grace alone through faith alone in Christ alone. Every person is born in sin and can only be reconciled to God through repentance and faith in the Lord Jesus Christ.',
  },
  {
    title: 'The Holy Spirit',
    body: 'We believe in the present ministry of the Holy Spirit, who indwells every believer and empowers them for godly living and service. We believe in the gifts of the Spirit for the edification of the Church.',
  },
  {
    title: 'The Church',
    body: 'We believe in the universal Church — the body and bride of Christ — made up of all who have been born again by the Spirit of God. The local church gathers to worship, disciple, and serve as a witness to the world.',
  },
  {
    title: 'Water Baptism & Communion',
    body: 'We believe in water baptism as an outward declaration of an inward faith, and in the Lord\'s Supper (Communion) as a memorial of Christ\'s death and a proclamation of His return.',
  },
  {
    title: 'The Second Coming',
    body: 'We believe in the personal, visible, and glorious return of the Lord Jesus Christ. At His coming, the dead in Christ shall rise first, and those who are alive shall be caught up to be with Him forever.',
  },
  {
    title: 'Resurrection & Eternal Life',
    body: 'We believe in the bodily resurrection of the dead — the saved to everlasting life in the presence of God, and the unsaved to everlasting separation from God.',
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
