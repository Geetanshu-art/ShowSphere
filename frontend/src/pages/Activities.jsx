
import { useState } from "react";
import {
  MapPin,
  CalendarDays,
  Ticket,
  ArrowLeft,
  Search,
  Compass
} from "lucide-react";

const activities = [
  {
    id: 1,
    title: "Adventure Park",
    category: "Adventure",
    location: "Gurugram",
    date: "Daily",
    price: 799,
    image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=700"
  },
  {
    id: 2,
    title: "Indoor Bowling Arena",
    category: "Gaming",
    location: "Delhi",
    date: "Daily",
    price: 399,
    image: "https://images.unsplash.com/photo-1511193311914-0346f16efe90?w=700"
  },
  {
    id: 3,
    title: "Paintball Experience",
    category: "Adventure",
    location: "Noida",
    date: "Daily",
    price: 599,
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=700"
  },
  {
    id: 4,
    title: "Creative Art Workshop",
    category: "Workshop",
    location: "Delhi",
    date: "Weekend",
    price: 499,
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=700"
  }
];

export default function Activities({ onBack, onBook }) {
  const [search, setSearch] = useState("");

  const filteredActivities = activities.filter((activity) =>
    activity.title.toLowerCase().includes(search.toLowerCase()) ||
    activity.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="page events-page">
      <div className="events-page-header">
        <button className="login" onClick={onBack}>
          <ArrowLeft size={17} />
          Back to Home
        </button>

        <div className="events-title">
          <p className="section-label">EXPLORE SOMETHING NEW</p>
          <h1>Discover Activities</h1>
          <p>Find exciting experiences and make your free time memorable.</p>
        </div>

        <div className="search-box events-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search activities..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <section className="movies-section">
        <div className="section-heading">
          <div>
            <p className="section-label">MAKE EVERY DAY COUNT</p>
            <h2>Popular Activities</h2>
          </div>

          <span className="location-label">
            <Compass size={16} /> India
          </span>
        </div>

        {filteredActivities.length === 0 ? (
          <p className="loading-message">No activities found.</p>
        ) : (
          <div className="movie-grid">
            {filteredActivities.map((activity) => (
              <div className="movie-card event-card" key={activity.id}>
                <div className="movie-poster">
                  <img src={activity.image} alt={activity.title} />
                </div>

                <div className="movie-info">
                  <p className="section-label">{activity.category}</p>
                  <h3>{activity.title}</h3>

                  <p className="event-detail">
                    <MapPin size={14} />
                    {activity.location}
                  </p>

                  <p className="event-detail">
                    <CalendarDays size={14} />
                    {activity.date}
                  </p>

                  <div className="movie-card-bottom">
                    <span>From ₹{activity.price}</span>

                    <button onClick={() => onBook(activity)}>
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
             