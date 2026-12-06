
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Ticket,
  CalendarDays,
  Clock,
  XCircle,
  Film,
  CheckCircle2,
  Armchair
} from "lucide-react";

export default function MyBookings({ onBack, token }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const headers = {
        Authorization: `Bearer ${token}`
      };

      const [movieResponse, experienceResponse] = await Promise.all([
        fetch("https://showsphere-24hl.onrender.com/api/bookings", { headers }),
        fetch("https://showsphere-24hl.onrender.com/api/experience-bookings", { headers })
      ]);

      const movieData = await movieResponse.json();
      const experienceData = await experienceResponse.json();

      if (!movieResponse.ok) {
        throw new Error(movieData.message || "Unable to fetch movie bookings");
      }

      if (!experienceResponse.ok) {
        throw new Error(
          experienceData.message || "Unable to fetch other bookings"
        );
      }

      const movieBookings = (movieData.bookings || []).map((booking) => ({
        ...booking,
        bookingType: "Movie"
      }));

      const experienceBookings = (
        experienceData.bookings || []
      ).map((booking) => ({
        ...booking,
        bookingType: "Experience"
      }));

      const allBookings = [
        ...movieBookings,
        ...experienceBookings
      ].sort(
        (a, b) =>
          new Date(b.createdAt) - new Date(a.createdAt)
      );

      setBookings(allBookings);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [token]);

  const cancelBooking = async (booking) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    try {
      const endpoint =
        booking.bookingType === "Movie"
          ? "bookings"
          : "experience-bookings";

      const response = await fetch(
        `https://showsphere-24hl.onrender.com/api/${endpoint}/${booking._id}/cancel`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Cancellation failed");
      }

      alert("Booking cancelled successfully!");
      fetchBookings();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <main className="mybookings-page">
      <div className="mybookings-topbar">
        <button className="booking-back" onClick={onBack}>
          <ArrowLeft size={18} />
          Back to Home
        </button>

        <div className="booking-brand">
          SHOW<span>SPHERE</span>
        </div>
      </div>

      <section className="mybookings-heading">
        <p className="booking-eyebrow">YOUR SHOWSPHERE ACCOUNT</p>
        <h1>Your <span>tickets.</span></h1>
        <p>All your experiences, together in one place.</p>
      </section>

      {!loading && !error && (
        <div className="mybookings-count">
          <Ticket size={18} />
          {bookings.length} {bookings.length === 1 ? "BOOKING" : "BOOKINGS"}
        </div>
      )}

      {loading ? (
        <div className="mybookings-message">
          Loading your bookings...
        </div>
      ) : error ? (
        <div className="mybookings-error">{error}</div>
      ) : bookings.length === 0 ? (
        <div className="mybookings-empty">
          <div className="empty-ticket-icon">
            <Ticket size={38} />
          </div>
          <h2>No tickets yet</h2>
          <p>Your next great experience is waiting to be booked.</p>
          <button className="booking-confirm-button" onClick={onBack}>
            Explore experiences
          </button>
        </div>
      ) : (
        <div className="mybookings-list">
          {bookings.map((booking) => {
            const isMovie = booking.bookingType === "Movie";
            const isConfirmed = booking.status === "Confirmed";

            return (
              <article className="myticket-card" key={booking._id}>
                <div className="myticket-main">
                  <div className="myticket-icon">
                    {isMovie ? <Film size={25} /> : <Ticket size={25} />}
                  </div>

                  <div className="myticket-info">
                    <p className="booking-small-label">
                      {isMovie
                        ? "MOVIE TICKET"
                        : `${booking.category || "EXPERIENCE"} TICKET`}
                    </p>

                    <h2>
                      {isMovie
                        ? booking.movie?.title || "Movie"
                        : booking.itemName}
                    </h2>

                    <div className="myticket-details">
                      <span>
                        <CalendarDays size={16} />
                        {booking.showDate
                          ? new Date(booking.showDate).toLocaleDateString()
                          : "Date unavailable"}
                      </span>

                      <span>
                        <Clock size={16} />
                        {booking.showTime || "Time unavailable"}
                      </span>

                      <span>
                        <Armchair size={16} />
                        {isMovie
                          ? (booking.seats || []).join(", ") || "No seats"
                          : `${booking.tickets || 0} tickets`}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="myticket-divider" />

                <div className="myticket-bottom">
                  <div>
                    <p className="booking-small-label">TOTAL PAID</p>
                    <h3>₹{booking.totalAmount}</h3>
                  </div>

                  <div className={`myticket-status ${isConfirmed ? "confirmed" : "cancelled"}`}>
                    {isConfirmed ? (
                      <CheckCircle2 size={15} />
                    ) : (
                      <XCircle size={15} />
                    )}
                    {booking.status}
                  </div>
                </div>

                {isConfirmed && (
                  <button
                    className="myticket-cancel"
                    onClick={() => cancelBooking(booking)}
                  >
                    <XCircle size={16} />
                    Cancel booking
                  </button>
                )}
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
