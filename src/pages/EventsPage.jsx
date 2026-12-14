import Seo from '../components/Seo';
import { staticPages } from '../seo/seoData';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import TopBar from '../components/TopBar';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import { getUpcomingEvents, urlFor } from '../lib/sanity';

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return {
    day: d.toLocaleDateString('en-GB', { day: 'numeric' }),
    month: d.toLocaleDateString('en-GB', { month: 'short' }).toUpperCase(),
    year: d.toLocaleDateString('en-GB', { year: 'numeric' }),
    weekday: d.toLocaleDateString('en-GB', { weekday: 'long' }),
    time: d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
  };
}

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.body.classList.add('nav-solid', 'nav-scrolled');
    return () => document.body.classList.remove('nav-solid', 'nav-scrolled');
  }, []);

  useEffect(() => {
    getUpcomingEvents()
      .then(setEvents)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="ep">
      <Seo {...staticPages['/events']} />
      <TopBar />
      <Nav />

      {/* Hero */}
      <section className="ep__hero">
        <div className="container">
          <h1 className="h-display ep__heading">Upcoming <em>Events</em></h1>
          <p className="lead ep__sub">
            Join us for worship, fellowship, and special gatherings across our branches.
          </p>
        </div>
      </section>

      {/* Events list */}
      <section className="ep__body">
        <div className="container">
          {loading ? (
            <div className="ep__loading">Loading events…</div>
          ) : events.length === 0 ? (
            <div className="ep__empty">
              <p>No upcoming events at the moment. Check back soon!</p>
              <Link to="/contact" className="btn btn--primary">Get in Touch</Link>
            </div>
          ) : (
            <div className="ep__list">
              {events.map((event) => {
                const { day, month, year, weekday, time } = formatDate(event.date);
                const desktopImg = event.image ? urlFor(event.image).width(1200).url() : null;
                const mobileImg = event.mobileImage
                  ? urlFor(event.mobileImage).width(600).height(750).fit('crop').url()
                  : desktopImg;

                return (
                  <article key={event._id} className="ep__card">
                    {/* Image */}
                    {desktopImg && (
                      <div className="ep__card-img">
                        {/* Desktop image */}
                        <img
                          className="ep__img-desktop"
                          src={desktopImg}
                          alt={event.title}
                          loading="lazy"
                        />
                        {/* Mobile image */}
                        <img
                          className="ep__img-mobile"
                          src={mobileImg}
                          alt={event.title}
                          loading="lazy"
                        />
                        {/* Date badge over image */}
                        <div className="ep__date-badge">
                          <span className="ep__badge-day">{day}</span>
                          <span className="ep__badge-month">{month}</span>
                          <span className="ep__badge-year">{year}</span>
                        </div>
                      </div>
                    )}

                    {/* Info */}
                    <div className="ep__card-info">
                      <div className="ep__card-left">
                        <h2 className="ep__card-title">{event.title}</h2>
                        {event.description && (
                          <p className="ep__card-desc">{event.description}</p>
                        )}
                      </div>
                      <div className="ep__card-right">
                        <div className="ep__card-meta">
                          <span className="ep__meta-item">
                            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
                              <rect x="2" y="3" width="12" height="11" rx="1.5"/><path d="M5 1v4M11 1v4M2 8h12"/>
                            </svg>
                            {weekday}, {day} {month} {year}
                          </span>
                          <span className="ep__meta-item">
                            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
                              <circle cx="8" cy="8" r="6"/><path d="M8 5v3l2 1.5"/>
                            </svg>
                            {time}
                          </span>
                          {event.location && (
                            <span className="ep__meta-item">
                              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
                                <path d="M8 14s-5-4.5-5-8a5 5 0 0 1 10 0c0 3.5-5 8-5 8z"/><circle cx="8" cy="6" r="1.5"/>
                              </svg>
                              {event.location}
                            </span>
                          )}
                        </div>
                        {event.mapUrl && (
                          <a href={event.mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn--primary ep__card-btn">
                            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" width="15" height="15">
                              <path d="M8 14s-5-4.5-5-8a5 5 0 0 1 10 0c0 3.5-5 8-5 8z"/><circle cx="8" cy="6" r="1.5"/>
                            </svg>
                            Get Directions
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
