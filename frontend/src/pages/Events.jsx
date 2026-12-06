
import { useState } from "react";
import {
  MapPin,
  CalendarDays,
  Ticket,
  ArrowLeft,
  Search
} from "lucide-react";

const events = [
  {
    id: 1,
    title: "Live Music Festival",
    category: "Music",
    location: "Delhi",
    date: "20 December 2026",
    price: 999,
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=700"
  },
  {
    id: 2,
    title: "Stand Up Comedy Night",
    category: "Comedy",
    location: "Gurugram",
    date: "22 December 2026",
    price: 499,
    image: "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=700"
  },
  {
    id: 3,
    title: "Electronic Music Night",
    category: "Music",
    location: "Noida",
    date: "25 December 2026",
    price: 799,
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=700"
  },
  {
    id: 4,
    title: "Summer Music Festival",
    category: "Festival",
    location: "Delhi",
    date: "28 December 2026",
    price: 1299,
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=700"
  }
];

export default function Events({ onBack, onBook }) {
  const [search, setSearch] = useState("");

  const filteredEvents = events.filter((event) =>
    event.title.toLowerCase().includes(search.toLowerCase()) ||
    event.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="page events-page">
      <div className="events-page-header">
        <button className="login" onClick={onBack}>
          <ArrowLeft size={17} />
          Back to Home
        </button>

        <div className="events-title">
          <p className="section-label">LIVE ENTERTAINMENT</p>
          <h1>Discover Events</h1>
          <p>Find your next unforgettable experience.</p>
        </div>

        <div className="search-box events-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search events..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <section className="movies-section">
        <div className="section-heading">
          <div>
            <p className="section-label">EXPLORE AND EXPERIENCE</p>
            <h2>Popular Events</h2>
          </div>

          <span className="location-label">
            <MapPin size={16} /> India
          </span>
        </div>

        {filteredEvents.length === 0 ? (
          <p className="loading-message">No events found.</p>
        ) : (
          <div className="movie-grid">
            {filteredEvents.map((event) => (
              <div className="movie-card event-card" key={event.id}>
                <div className="movie-poster">
                  <img src={event.image} alt={event.title} />
                </div>

                <div className="movie-info">
                  <p className="section-label">{event.category}</p>
                  <h3>{event.title}</h3>

                  <p className="event-detail">
                    <MapPin size={14} /> {event.location}
                  </p>

                  <p className="event-detail">
                    <CalendarDays size={14} /> {event.date}
                  </p>

                  <div className="movie-card-bottom">
                    <span>From ₹{event.price}</span>

                    <button onClick={() => onBook(event)}>
                      <Ticket size={14} /> Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
