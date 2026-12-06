
import { useState } from "react";
import {
  ArrowLeft,
  Clock,
  Star,
  CalendarDays,
  Languages,
  Ticket,
  Play
} from "lucide-react";

import Booking from "./Booking";

export default function MovieDetails({
  movie,
  onBack,
  token,
  user,
  onLoginRequest
}) {
  const [showBooking, setShowBooking] = useState(false);

  if (!movie) return null;

  if (showBooking) {
    return (
      <Booking
        movie={movie}
        token={token}
        onBack={() => setShowBooking(false)}
      />
    );
  }

  return (
    <main className="movie-detail-page">
      <div className="movie-detail-topbar">
        <button className="booking-back" onClick={onBack}>
          <ArrowLeft size={18} />
          Back to movies
        </button>

        <div className="booking-brand">
          SHOW<span>SPHERE</span>
        </div>
      </div>

      <section className="movie-detail-container">
        <div className="movie-detail-poster">
          {movie.poster ? (
            <img src={movie.poster} alt={movie.title} />
          ) : (
            <div className="movie-detail-placeholder">
              <Ticket size={55} />
            </div>
          )}

          <div className="movie-poster-overlay">
            <span><Play size={14} /> NOW SHOWING</span>
          </div>
        </div>

        <div className="movie-detail-info">
          <p className="booking-eyebrow">THE BIG SCREEN EXPERIENCE</p>

          <h1>{movie.title}</h1>

          <div className="movie-detail-rating">
            <Star size={19} fill="currentColor" />
            <strong>{movie.rating || "N/A"}</strong>
            <span>/ 10</span>
          </div>

          <div className="movie-detail-tags">
            {movie.genre?.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>

          <div className="movie-detail-meta">
            <div>
              <Clock size={19} />
              <span>{movie.duration ? `${movie.duration} min` : "Duration unavailable"}</span>
            </div>

            <div>
              <Languages size={19} />
              <span>{movie.language || "Language unavailable"}</span>
            </div>

            <div>
              <CalendarDays size={19} />
              <span>
                {movie.releaseDate
                  ? new Date(movie.releaseDate).toLocaleDateString()
                  : "Release date unavailable"}
              </span>
            </div>
          </div>

          <div className="movie-detail-divider" />

          <div className="movie-about">
            <h3>About the movie</h3>
            <p>
              {movie.description || "Movie description is not available."}
            </p>
          </div>

          <div className="movie-detail-actions">
            <button
              className="movie-detail-book"
              onClick={() => {
                if (!token) {
                  onLoginRequest();
                  return;
                }

                setShowBooking(true);
              }}
            >
              <Ticket size={19} />
              Book tickets
            </button>

            <button className="movie-detail-back" onClick={onBack}>
              Explore more movies
            </button>
          </div>

          <p className="movie-detail-note">
            Your next movie experience starts here.
          </p>
        </div>
      </section>
    </main>
  );
}
