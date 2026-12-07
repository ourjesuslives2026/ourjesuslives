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
    month: d.toLocaleDateString('en-GB', { month: 'short' }),
    year: d.toLocaleDateString('en-GB', { year: 'numeric' }),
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
      <TopBar />
      <Nav />

      {/* Hero */}
      <section className="ep__hero">
        <div className="container">
          <p className="ep__eyebrow">What's On</p>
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
                const { day, month, year, time } = formatDate(event.date);
                return (
                  <div key={event._id} className="ep__card">
                    {event.image && (
                      <div className="ep__card-img">
                        <img
                          src={urlFor(event.image).width(640).height(400).fit('crop').url()}
                          alt={event.title}
                          loading="lazy"
                        />
                      </div>
                    )}
                    <div className="ep__card-body">
                      <div className="ep__card-date">
                        <span className="ep__date-day">{day}</span>
                        <span className="ep__date-month">{month}</span>
                        <span className="ep__date-year">{year}</span>
                      </div>
                      <div className="ep__card-content">
                        <h2 className="ep__card-title">{event.title}</h2>
                        <div className="ep__card-meta">
                          {event.location && (
                            <span className="ep__meta-item">
                              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
                                <path d="M8 14s-5-4.5-5-8a5 5 0 0 1 10 0c0 3.5-5 8-5 8z"/><circle cx="8" cy="6" r="1.5"/>
                              </svg>
                              {event.location}
                            </span>
                          )}
                          <span className="ep__meta-item">
                            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
                              <circle cx="8" cy="8" r="6"/><path d="M8 5v3l2 1.5"/>
                            </svg>
                            {time}
                          </span>
                        </div>
                        {event.description && (
                          <p className="ep__card-desc">{event.description}</p>
                        )}
                        {event.link && (
                          <a href={event.link} target="_blank" rel="noopener noreferrer" className="btn btn--primary ep__card-btn">
                            Find Out More →
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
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
