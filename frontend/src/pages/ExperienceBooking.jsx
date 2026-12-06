
import { useState } from "react";
import {
  ArrowLeft,
  Ticket,
  CalendarDays,
  Clock,
  Minus,
  Plus,
  CheckCircle,
  MapPin,
  ShieldCheck
} from "lucide-react";

export default function ExperienceBooking({
  item,
  category,
  onBack,
  token
}) {
  const [showDate, setShowDate] = useState("");
  const [showTime, setShowTime] = useState("06:30 PM");
  const [tickets, setTickets] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const ticketPrice = Number(item.price) || 499;
  const totalAmount = ticketPrice * tickets;

  const formattedDate = showDate
    ? new Date(`${showDate}T12:00:00`).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
      })
    : "";

  const handleBooking = async () => {
    if (!showDate) {
      setError("Please select a date.");
      return;
    }

    if (!token) {
      setError("Please login first.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://showsphere-24hl.onrender.com/api/experience-bookings",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            category,
            itemName: item.title,
            showDate,
            showTime,
            tickets,
            totalAmount
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Booking failed");
      }

      setSuccess(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <main className="experience-success-page">
        <div className="experience-success-container">

          <div className="success-icon">
            <CheckCircle size={42} />
          </div>

          <p className="booking-eyebrow">SHOWSPHERE BOOKING</p>

          <h1>Booking Confirmed!</h1>

          <p className="success-description">
            Your booking has been saved successfully.
          </p>

          <div className="experience-ticket">

            <div className="experience-ticket-header">
              <div>
                <p className="ticket-brand">SHOWSPHERE</p>
                <h2>Your Digital Ticket</h2>
              </div>

              <Ticket size={38} />
            </div>

            {item.image && (
              <img
                className="experience-ticket-image"
                src={item.image}
                alt={item.title}
              />
            )}

            <div className="experience-ticket-body">

              <p className="booking-eyebrow">
                {category.toUpperCase()}
              </p>

              <h2 className="experience-ticket-title">
                {item.title}
              </h2>

              <div className="ticket-details-grid">

                <div>
                  <span>DATE</span>
                  <p>
                    <CalendarDays size={15} />
                    {formattedDate}
                  </p>
                </div>

                <div>
                  <span>TIME</span>
                  <p>
                    <Clock size={15} />
                    {showTime}
                  </p>
                </div>

                <div>
                  <span>LOCATION</span>
                  <p>
                    <MapPin size={15} />
                    {item.location || "India"}
                  </p>
                </div>

                <div>
                  <span>TICKETS</span>
                  <p>{tickets} Ticket(s)</p>
                </div>

              </div>

              <div className="ticket-divider" />

              <div className="ticket-total-row">
                <div>
                  <span>TOTAL AMOUNT</span>
                  <h2>₹{totalAmount}</h2>
                </div>

                <span className="ticket-confirmed">
                  CONFIRMED
                </span>
              </div>

            </div>

            <div className="experience-ticket-footer">
              <ShieldCheck size={16} />
              Booking saved in your ShowSphere account
            </div>

          </div>

          <button
            className="experience-back-home"
            onClick={onBack}
          >
            Back to Home
          </button>

        </div>
      </main>
    );
  }

  return (
    <main className="experience-booking-page">

      <div className="experience-booking-topbar">
        <button className="booking-back" onClick={onBack}>
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="booking-brand">
          SHOW<span>SPHERE</span>
        </div>
      </div>

      <div className="experience-booking-container">

        <div className="experience-booking-heading">
          <p className="booking-eyebrow">
            {category.toUpperCase()} BOOKING
          </p>

          <h1>Book Your Experience</h1>

          <p>
            Complete your booking and get ready for an unforgettable experience.
          </p>
        </div>

        <div className="experience-booking-layout">

          <div className="experience-booking-main">

            {item.image && (
              <img
                className="experience-booking-image"
                src={item.image}
                alt={item.title}
              />
            )}

            <div className="experience-booking-content">

              <p className="booking-eyebrow">
                YOUR EXPERIENCE
              </p>

              <h2>{item.title}</h2>

              <p className="experience-price">
                ₹{ticketPrice}
                <span> / person</span>
              </p>

              <div className="experience-form-divider" />

              <div className="experience-form-section">

                <label>
                  <CalendarDays size={18} />
                  Select Date
                </label>

                <input
                  className="experience-date-input"
                  type="date"
                  value={showDate}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={(e) => setShowDate(e.target.value)}
                />

              </div>

              <div className="experience-form-section">

                <label>
                  <Clock size={18} />
                  Select Time
                </label>

                <select
                  className="experience-time-select"
                  value={showTime}
                  onChange={(e) => setShowTime(e.target.value)}
                >
                  <option>10:00 AM</option>
                  <option>01:30 PM</option>
                  <option>04:00 PM</option>
                  <option>06:30 PM</option>
                  <option>09:00 PM</option>
                </select>

              </div>

              <div className="experience-form-section">

                <label>
                  <Ticket size={18} />
                  Number of Tickets
                </label>

                <div className="experience-ticket-counter">

                  <button
                    onClick={() => setTickets(Math.max(1, tickets - 1))}
                    disabled={tickets <= 1}
                  >
                    <Minus size={17} />
                  </button>

                  <strong>{tickets}</strong>

                  <button
                    onClick={() => setTickets(Math.min(10, tickets + 1))}
                    disabled={tickets >= 10}
                  >
                    <Plus size={17} />
                  </button>

                </div>

                <p className="experience-limit">
                  You can book up to 10 tickets.
                </p>

              </div>

            </div>
          </div>

          <aside className="experience-booking-summary">

            <p className="booking-eyebrow">BOOKING SUMMARY</p>

            <h2>Your Order</h2>

            <div className="summary-item-name">
              {item.title}
            </div>

            <div className="experience-summary-row">
              <span>Price per ticket</span>
              <strong>₹{ticketPrice}</strong>
            </div>

            <div className="experience-summary-row">
              <span>Tickets</span>
              <strong>× {tickets}</strong>
            </div>

            <div className="experience-summary-row">
              <span>Subtotal</span>
              <strong>₹{totalAmount}</strong>
            </div>

            <div className="experience-summary-divider" />

            <div className="experience-summary-total">
              <span>Total Amount</span>
              <h2>₹{totalAmount}</h2>
            </div>

            <button
              className="experience-confirm-button"
              onClick={handleBooking}
              disabled={loading}
            >
              {loading ? "Confirming..." : "Confirm Booking"}
              {!loading && <Ticket size={17} />}
            </button>

            {error && (
              <p className="experience-booking-error">
                {error}
              </p>
            )}

            <p className="experience-payment-note">
              <ShieldCheck size={15} />
              Secure booking through ShowSphere
            </p>

            <p className="experience-no-payment">
              Online payment will be added in a future phase.
            </p>

          </aside>

        </div>
      </div>
    </main>
  );
}
