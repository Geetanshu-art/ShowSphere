
import { useState } from "react";
import {
  MapPin,
  CalendarDays,
  Ticket,
  ArrowLeft,
  Search
} from "lucide-react";

const plays = [
  {
    id: 1,
    title: "The Merchant of Venice",
    category: "Drama",
    location: "Delhi",
    date: "18 December 2026",
    price: 599,
    image: "https://images.unsplash.com/photo-1503095396549-807759245b35?w=700"
  },
  {
    id: 2,
    title: "The Comedy Factory",
    category: "Comedy",
    location: "Gurugram",
    date: "21 December 2026",
    price: 399,
    image: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=700"
  },
  {
    id: 3,
    title: "A Night of Theatre",
    category: "Theatre",
    location: "Noida",
    date: "24 December 2026",
    price: 499,
    image: "https://images.unsplash.com/photo-1503095396549-807759245b35?w=700"
  },
  {
    id: 4,
    title: "The Last Show",
    category: "Drama",
    location: "Delhi",
    date: "28 December 2026",
    price: 699,
    image: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=700"
  }
];

export default function Plays({ onBack, onBook }) {
  const [search, setSearch] = useState("");

  const filteredPlays = plays.filter((play) =>
    play.title.toLowerCase().includes(search.toLowerCase()) ||
    play.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="page events-page">
      <div className="events-page-header">
        <button className="login" onClick={onBack}>
          <ArrowLeft size={17} />
          Back to Home
        </button>

        <div className="events-title">
          <p className="section-label">THEATRE & PERFORMANCES</p>
          <h1>Discover Plays</h1>
          <p>Experience stories, drama and live performances.</p>
        </div>

        <div className="search-box events-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search plays..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <section className="movies-section">
        <div className="section-heading">
          <div>
            <p className="section-label">LIVE ON STAGE</p>
            <h2>Popular Plays</h2>
          </div>

          <span className="location-label">
            <MapPin size={16} /> India
          </span>
        </div>

        {filteredPlays.length === 0 ? (
          <p className="loading-message">No plays found.</p>
        ) : (
          <div className="movie-grid">
            {filteredPlays.map((play) => (
              <div className="movie-card event-card" key={play.id}>
                <div className="movie-poster">
                  <img src={play.image} alt={play.title} />
                </div>

                <div className="movie-info">
                  <p className="section-label">{play.category}</p>
                  <h3>{play.title}</h3>

                  <p className="event-detail">
                    <MapPin size={14} /> {play.location}
                  </p>

                  <p className="event-detail">
                    <CalendarDays size={14} /> {play.date}
                  </p>

                  <div className="movie-card-bottom">
                    <span>From ₹{play.price}</span>

                    <button onClick={() => onBook(play)}>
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
