import Seo from '../components/Seo';
import { staticPages } from '../seo/seoData';
import { useEffect } from 'react';
import Nav from '../components/Nav';
import Footer from '../components/Footer';

const beliefs = [
  'We Believe In One God-Father, Son And Holy Spirit, Creator Of All Things.',
  'We Believe That The Lord Jesus Christ, The Only Begotten Son Of God, Was Conceived Of The Holy Spirit, Born Of The Virgin Mary, Was Crucified, Died, Was Buried, Was Resurrected, Ascended Into Heaven, And Is Now Seated At The Right Hand Of God The Father And Is True God And True Man.',
  'We Believe The Bible In Its Entirety To Be The Inspired Word Of God And The Infallible Rule Of Faith And Conduct.',
  'We Believe In The Resurrection Of The Dead, The Eternal Happiness Of The Saved, And The Eternal Punishment Of The Lost.',
  'We Believe In Personal Salvation Of Believers Through The Shed Blood Of Jesus Christ. We Believe In Sanctification Through The Word Of God And By The Holy Spirit, And We Believe In Personal Holiness, Purity Of Heart And Life.',
  'We Believe In Divine Healing, Through Faith In The Name Of Jesus Christ, And That Healing Is Included In The Redemption.',
  'We Believe In Water Baptism, In The Baptism In The Holy Spirit As Distinct From The New Birth, In Speaking With Tongues As The Spirit Of God Gives Utterance (Acts 2:4), In The Gifts Of The Spirit, And The Evidence Of The Fruit Of The Spirit.',
  'We Believe That All Of These Are Available To Believers.',
  'We Believe In The Christian\'s Hope-The Soon-Coming, Personal Return Of The Lord Jesus Christ.',
];

export default function StatementOfFaithPage() {
  useEffect(() => {
    document.body.classList.add('nav-solid', 'nav-scrolled');
    return () => document.body.classList.remove('nav-solid', 'nav-scrolled');
  }, []);

  return (
    <div className="sof">
      <Seo {...staticPages['/statement-of-faith']} />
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
              <p className="sof__item-text">{b}</p>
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
