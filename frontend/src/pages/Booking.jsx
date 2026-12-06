
import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Ticket,
  Armchair,
  CalendarDays,
  Clock,
  CheckCircle2,
  Info
} from "lucide-react";

export default function Booking({ movie, onBack, token }) {
  const [showDate, setShowDate] = useState("");
  const [showTime, setShowTime] = useState("06:30 PM");
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookedSeats, setBookedSeats] = useState([]);
  const [loading, setLoading] = useState(false);
  const [seatLoading, setSeatLoading] = useState(false);
  const [seatError, setSeatError] = useState("");

  const seatPrice = 250;
  const totalAmount = selectedSeats.length * seatPrice;

  const seatRows = [
    ["A1", "A2", "A3", "A4"],
    ["B1", "B2", "B3", "B4"],
    ["C1", "C2", "C3", "C4"]
  ];

  useEffect(() => {
    if (!showDate || !movie?._id) {
      setBookedSeats([]);
      setSelectedSeats([]);
      setSeatError("");
      return;
    }

    const fetchBookedSeats = async () => {
      setSeatLoading(true);
      setSeatError("");
      setSelectedSeats([]);

      try {
        const params = new URLSearchParams({
          movieId: movie._id,
          showDate,
          showTime
        });

        const response = await fetch(
          `https://showsphere-24hl.onrender.com/api/bookings/seats?${params.toString()}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Could not load seats");
        }

        setBookedSeats(data.bookedSeats || []);
      } catch (error) {
        setSeatError(error.message);
        setBookedSeats([]);
      } finally {
        setSeatLoading(false);
      }
    };

    fetchBookedSeats();
  }, [movie?._id, showDate, showTime]);

  const toggleSeat = (seat) => {
    if (
      bookedSeats.includes(seat) ||
      seatLoading ||
      seatError
    ) {
      return;
    }

    setSelectedSeats((prev) =>
      prev.includes(seat)
        ? prev.filter((item) => item !== seat)
        : [...prev, seat]
    );
  };

  const confirmBooking = async () => {
    if (!token) {
      alert("Please login first.");
      return;
    }

    if (!showDate || selectedSeats.length === 0) {
      alert("Please select date and seats");
      return;
    }

    if (seatLoading || seatError) {
      alert("Please wait until seat availability loads.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "https://showsphere-24hl.onrender.com/api/bookings",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            movieId: movie._id,
            showDate,
            showTime,
            seats: selectedSeats,
            totalAmount
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Booking failed");
      }

      alert("Booking confirmed successfully!");
      onBack();
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="booking-page">
      <div className="booking-topbar">
        <button className="booking-back" onClick={onBack}>
          <ArrowLeft size={18} />
          Back to movie
        </button>

        <div className="booking-brand">
          SHOW<span>SPHERE</span>
        </div>
      </div>

      <div className="booking-heading">
        <p className="booking-eyebrow">YOUR NEXT EXPERIENCE</p>
        <h1>Book your <span>tickets.</span></h1>
        <p>Choose your show, pick your seats and get ready for the experience.</p>
      </div>

      <div className="booking-layout">
        <section className="booking-main-card">
          <div className="booking-movie-heading">
            <div className="booking-movie-poster">
              {movie.poster ? (
                <img src={movie.poster} alt={movie.title} />
              ) : (
                <Ticket size={28} />
              )}
            </div>

            <div>
              <p className="booking-small-label">NOW BOOKING</p>
              <h2>{movie.title}</h2>
              <p>{movie.language} {movie.duration ? ` • ${movie.duration} min` : ""}</p>
            </div>
          </div>

          <div className="booking-divider" />

          <div className="booking-section">
            <div className="booking-section-title">
              <CalendarDays size={19} />
              <h3>Select date</h3>
            </div>

            <input
              className="booking-date-input"
              type="date"
              min={new Date().toISOString().split("T")[0]}
              value={showDate}
              onChange={(e) => setShowDate(e.target.value)}
            />
          </div>

          <div className="booking-section">
            <div className="booking-section-title">
              <Clock size={19} />
              <h3>Choose show time</h3>
            </div>

            <div className="booking-time-options">
              {["10:00 AM", "02:00 PM", "06:30 PM", "09:30 PM"].map((time) => (
                <button
                  key={time}
                  className={`booking-time ${showTime === time ? "active" : ""}`}
                  onClick={() => setShowTime(time)}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          <div className="booking-divider" />

          <div className="booking-section">
            <div className="booking-section-title">
              <Armchair size={19} />
              <h3>Select your seats</h3>
            </div>

            <p className="booking-seat-instruction">
              Select your preferred seats from the layout below.
            </p>

            <div className="booking-screen">
              <div className="booking-screen-line" />
              <span>SCREEN THIS WAY</span>
            </div>

            <div className="booking-seat-layout">
              {seatRows.map((row, index) => (
                <div className="booking-seat-row" key={index}>
                  <span className="booking-row-label">
                    {String.fromCharCode(65 + index)}
                  </span>

                  {row.map((seat) => {
                    const isBooked = bookedSeats.includes(seat);
                    const isSelected = selectedSeats.includes(seat);

                    return (
                      <button
                        key={seat}
                        className={`booking-seat ${
                          isBooked ? "booked" : ""
                        } ${isSelected ? "selected" : ""}`}
                        disabled={isBooked || seatLoading || !!seatError}
                        onClick={() => toggleSeat(seat)}
                        title={isBooked ? "Already booked" : seat}
                      >
                        <Armchair size={18} />
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            <div className="booking-seat-legend">
              <span><i className="legend-available" /> Available</span>
              <span><i className="legend-selected" /> Selected</span>
              <span><i className="legend-booked" /> Booked</span>
            </div>

            {!showDate && (
              <p className="booking-notice">
                <Info size={16} />
                Select a date to check seat availability.
              </p>
            )}

            {seatLoading && (
              <p className="booking-status">Loading seat availability...</p>
            )}

            {seatError && (
              <p className="booking-error">
                {seatError}. Please try changing the date or time.
              </p>
            )}
          </div>
        </section>

        <aside className="booking-summary-card">
          <p className="booking-small-label">YOUR ORDER</p>
          <h2>Booking summary</h2>

          <div className="booking-summary-movie">
            <span>Movie</span>
            <strong>{movie.title}</strong>
          </div>

          <div className="booking-summary-movie">
            <span>Date</span>
            <strong>{showDate || "Not selected"}</strong>
          </div>

          <div className="booking-summary-movie">
            <span>Show time</span>
            <strong>{showTime}</strong>
          </div>

          <div className="booking-summary-movie">
            <span>Selected seats</span>
            <strong>
              {selectedSeats.length > 0
                ? selectedSeats.join(", ")
                : "None"}
            </strong>
          </div>

          <div className="booking-divider" />

          <div className="booking-price-row">
            <span>Ticket price</span>
            <strong>₹{seatPrice} × {selectedSeats.length}</strong>
          </div>

          <div className="booking-total">
            <span>Total amount</span>
            <strong>₹{totalAmount}</strong>
          </div>

          <button
            className="booking-confirm-button"
            onClick={confirmBooking}
            disabled={
              loading ||
              seatLoading ||
              !!seatError ||
              !showDate ||
              selectedSeats.length === 0
            }
          >
            {loading ? "Processing..." : (
              <>
                <Ticket size={18} />
                Confirm booking
              </>
            )}
          </button>

          <p className="booking-secure-note">
            <CheckCircle2 size={15} />
            Your booking will be saved to your account.
          </p>
        </aside>
      </div>
    </main>
  );
}
