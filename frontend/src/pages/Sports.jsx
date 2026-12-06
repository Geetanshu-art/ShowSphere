
import { useState } from "react";
import {
  MapPin,
  CalendarDays,
  Ticket,
  ArrowLeft,
  Search,
  Trophy
} from "lucide-react";

const sports = [
  {
    id: 1,
    title: "Cricket Championship",
    category: "Cricket",
    location: "Delhi",
    date: "19 December 2026",
    price: 499,
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=700"
  },
  {
    id: 2,
    title: "Football League",
    category: "Football",
    location: "Mumbai",
    date: "22 December 2026",
    price: 699,
    image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=700"
  },
  {
    id: 3,
    title: "Basketball Tournament",
    category: "Basketball",
    location: "Gurugram",
    date: "25 December 2026",
    price: 399,
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=700"
  },
  {
    id: 4,
    title: "Tennis Open",
    category: "Tennis",
    location: "Noida",
    date: "28 December 2026",
    price: 599,
    image: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=700"
  }
];

export default function Sports({ onBack, onBook }) {
  const [search, setSearch] = useState("");

  const filteredSports = sports.filter((sport) =>
    sport.title.toLowerCase().includes(search.toLowerCase()) ||
    sport.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="page events-page">
      <div className="events-page-header">
        <button className="login" onClick={onBack}>
          <ArrowLeft size={17} />
          Back to Home
        </button>

        <div className="events-title">
          <p className="section-label">SPORTS & TOURNAMENTS</p>
          <h1>Discover Sports</h1>
          <p>Be there for the action. Experience every moment live.</p>
        </div>

        <div className="search-box events-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search sports..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <section className="movies-section">
        <div className="section-heading">
          <div>
            <p className="section-label">FEEL THE GAME</p>
            <h2>Popular Sports</h2>
          </div>

          <span className="location-label">
            <Trophy size={16} /> India
          </span>
        </div>

        {filteredSports.length === 0 ? (
          <p className="loading-message">No sports events found.</p>
        ) : (
          <div className="movie-grid">
            {filteredSports.map((sport) => (
              <div className="movie-card event-card" key={sport.id}>
                <div className="movie-poster">
                  <img src={sport.image} alt={sport.title} />
                </div>

                <div className="movie-info">
                  <p className="section-label">{sport.category}</p>
                  <h3>{sport.title}</h3>

                  <p className="event-detail">
                    <MapPin size={14} />
                    {sport.location}
                  </p>

                  <p className="event-detail">
                    <CalendarDays size={14} />
                    {sport.date}
                  </p>

                  <div className="movie-card-bottom">
                    <span>From ₹{sport.price}</span>

                    <button onClick={() => onBook(sport)}>
                      <Ticket size={14} />
                      Book Now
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
