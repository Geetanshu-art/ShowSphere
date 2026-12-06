
import { useState, useEffect } from "react";
import {
  Clapperboard,
  Ticket,
  Search,
  MapPin,
  ChevronRight,
  LogOut,
  UserRound,
  Music,
  Drama,
  Trophy,
  Compass,
  Sparkles
} from "lucide-react";

import MovieDetails from "./pages/MovieDetails";
import MyBookings from "./pages/MyBookings";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Events from "./pages/Events";
import Plays from "./pages/Plays";
import Sports from "./pages/Sports";
import Activities from "./pages/Activities";
import ExperienceBooking from "./pages/ExperienceBooking";

export default function App() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [pendingExperience, setPendingExperience] = useState(null);

  const [showBookings, setShowBookings] = useState(false);
  const [showEvents, setShowEvents] = useState(false);
  const [showPlays, setShowPlays] = useState(false);
  const [showSports, setShowSports] = useState(false);
  const [showActivities, setShowActivities] = useState(false);

  const [authPage, setAuthPage] = useState("");

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("showsphere_user")) || null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(
    () => localStorage.getItem("showsphere_token") || ""
  );

  useEffect(() => {
    fetch("https://showsphere-24hl.onrender.com/api/movies")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Unable to fetch movies");
        }
        return res.json();
      })
      .then((data) => {
        setMovies(data.movies || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Movies load nahi ho paayi. Please try again.");
        setLoading(false);
      });
  }, []);

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleLogin = (userData, userToken) => {
    setUser(userData);
    setToken(userToken);

    localStorage.setItem(
      "showsphere_user",
      JSON.stringify(userData)
    );

    localStorage.setItem("showsphere_token", userToken);

    setAuthPage("");

    if (pendingExperience) {
      setSelectedExperience(pendingExperience);
      setPendingExperience(null);
    }
  };

  const handleSignup = () => {
    setAuthPage("login");
  };

  const handleExperienceBook = (item, category) => {
    const experience = { item, category };

    if (!user || !token) {
      setPendingExperience(experience);
      setAuthPage("login");
      return;
    }

    setSelectedExperience(experience);
  };

  const handleLogout = () => {
    setUser(null);
    setToken("");

    localStorage.removeItem("showsphere_user");
    localStorage.removeItem("showsphere_token");

    setShowBookings(false);
    setShowEvents(false);
    setShowPlays(false);
    setShowSports(false);
    setShowActivities(false);
    setSelectedExperience(null);
    setPendingExperience(null);
    setAuthPage("");
    setSelectedMovie(null);

    alert("Logged out successfully!");
  };

  const goToMovies = () => {
    setShowBookings(false);
    setShowEvents(false);
    setShowPlays(false);
    setShowSports(false);
    setShowActivities(false);
    setSelectedMovie(null);
    setSelectedExperience(null);

    setTimeout(() => {
      document.getElementById("movies")?.scrollIntoView({
        behavior: "smooth"
      });
    }, 100);
  };

  if (authPage === "login") {
    return (
      <Login
        onBack={() => {
          setAuthPage("");
          setPendingExperience(null);
        }}
        onLogin={handleLogin}
        onSignup={() => setAuthPage("signup")}
      />
    );
  }

  if (authPage === "signup") {
    return (
      <Signup
        onBack={() => setAuthPage("")}
        onSignup={handleSignup}
        onLogin={() => setAuthPage("login")}
      />
    );
  }

  if (showBookings) {
    return (
      <MyBookings
        token={token}
        onBack={() => setShowBookings(false)}
      />
    );
  }

  if (selectedExperience) {
    return (
      <ExperienceBooking
        item={selectedExperience.item}
        category={selectedExperience.category}
        token={token}
        onBack={() => setSelectedExperience(null)}
      />
    );
  }

  if (showEvents) {
    return (
      <Events
        onBack={() => setShowEvents(false)}
        onBook={(item) => handleExperienceBook(item, "Event")}
      />
    );
  }

  if (showPlays) {
    return (
      <Plays
        onBack={() => setShowPlays(false)}
        onBook={(item) => handleExperienceBook(item, "Play")}
      />
    );
  }

  if (showSports) {
    return (
      <Sports
        onBack={() => setShowSports(false)}
        onBook={(item) => handleExperienceBook(item, "Sport")}
      />
    );
  }

  if (showActivities) {
    return (
      <Activities
        onBack={() => setShowActivities(false)}
        onBook={(item) => handleExperienceBook(item, "Activity")}
      />
    );
  }

  if (selectedMovie) {
    return (
      <MovieDetails
        movie={selectedMovie}
        token={token}
        user={user}
        onBack={() => setSelectedMovie(null)}
        onLoginRequest={() => {
          setSelectedMovie(null);
          setAuthPage("login");
        }}
      />
    );
  }

  return (
    <main className="page">

      {/* NAVBAR */}

      <nav className="navbar">
        <div
          className="logo"
          onClick={() => {
            setSelectedMovie(null);
            setSelectedExperience(null);
            setShowBookings(false);
            setShowEvents(false);
            setShowPlays(false);
            setShowSports(false);
            setShowActivities(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <div className="brand-icon">
            <Clapperboard size={23} />
          </div>

          <span>
            Show<span className="logo-highlight">Sphere</span>
          </span>
        </div>

        <div className="search-box">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search movies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="nav-actions">
          <button
            className="login"
            onClick={() => {
              if (user && token) {
                setShowBookings(true);
              } else {
                setAuthPage("login");
              }
            }}
          >
            <Ticket size={17} />
            My Bookings
          </button>

          {user && token ? (
            <>
              <span className="user-name">
                <UserRound size={17} />
                {user.name}
              </span>

              <button className="login" onClick={handleLogout}>
                <LogOut size={17} />
                Logout
              </button>
            </>
          ) : (
            <button
              className="login"
              onClick={() => setAuthPage("login")}
            >
              Sign In
            </button>
          )}
        </div>
      </nav>

      {/* CATEGORY NAVIGATION */}

      <div className="category-nav">
        <button
          className="active-category"
          onClick={goToMovies}
        >
          <Clapperboard size={17} />
          Movies
        </button>

        <button onClick={() => setShowEvents(true)}>
          <Music size={17} />
          Events
        </button>

        <button onClick={() => setShowPlays(true)}>
          <Drama size={17} />
          Plays
        </button>

        <button onClick={() => setShowSports(true)}>
          <Trophy size={17} />
          Sports
        </button>

        <button onClick={() => setShowActivities(true)}>
          <Compass size={17} />
          Activities
        </button>
      </div>

      {/* HERO SECTION */}

      <section className="hero">
        <div className="hero-content">

          <div className="hero-tag">
            <Sparkles size={15} />
            YOUR WORLD OF ENTERTAINMENT
          </div>

          <h1>
            Every moment.
            <br />
            <span>One experience.</span>
          </h1>

          <p>
            Discover something exciting. From blockbuster movies
            to unforgettable live experiences, it's all here.
          </p>

          <div className="hero-buttons">
            <button
              className="book-button"
              onClick={goToMovies}
            >
              Explore Movies
              <ChevronRight size={19} />
            </button>

            <span className="hero-note">
              Discover. Book. Experience.
            </span>
          </div>
        </div>

        <div className="hero-decoration">
          <div className="hero-orbit orbit-one"></div>
          <div className="hero-orbit orbit-two"></div>

          <div className="hero-circle">
            <Clapperboard size={65} />
          </div>

          <div className="floating-ticket">
            <Ticket size={24} />
          </div>
        </div>
      </section>

      {/* MOVIES SECTION */}

      <section className="movies-section" id="movies">
        <div className="section-heading">
          <div>
            <p className="section-label">
              CURATED FOR YOU
            </p>

            <h2>Trending Movies</h2>

            <p className="section-description">
              The stories everyone's talking about.
            </p>
          </div>

          <span className="location-label">
            <MapPin size={17} />
            India
          </span>
        </div>

        {loading ? (
          <p className="loading-message">
            Loading movies...
          </p>
        ) : error ? (
          <p className="error-message">
            {error}
          </p>
        ) : filteredMovies.length === 0 ? (
          <p className="loading-message">
            No movies found.
          </p>
        ) : (
          <div className="movie-grid">
            {filteredMovies.map((movie) => (
              <div className="movie-card" key={movie._id}>
                <div className="movie-poster">
                  {movie.poster ? (
                    <img
                      src={movie.poster}
                      alt={movie.title}
                    />
                  ) : (
                    <div className="poster-placeholder">
                      <Clapperboard size={45} />
                      <span>{movie.title}</span>
                    </div>
                  )}
                </div>

                <div className="movie-info">
                  <h3>{movie.title}</h3>

                  <p>{movie.genre?.join(" • ")}</p>

                  <div className="movie-card-bottom">
                    <span>
                      ⭐ {movie.rating || "N/A"}
                    </span>

                    <button
                      onClick={() => setSelectedMovie(movie)}
                    >
                      Book Now
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* EXPERIENCE SECTION */}

      <section className="experience-section">
        <div>
          <p className="section-label">
            BEYOND THE ORDINARY
          </p>

          <h2>
            Find your next favourite experience.
          </h2>

          <p>
            Great stories, live performances and unforgettable
            moments are waiting for you.
          </p>
        </div>

        <div className="experience-icon">
          <Sparkles size={48} />
        </div>
      </section>

      {/* FOOTER */}

      <footer className="footer">
        <div className="logo">
          <div className="brand-icon">
            <Clapperboard size={21} />
          </div>

          <span>
            Show<span className="logo-highlight">Sphere</span>
          </span>
        </div>

        <p>© 2026 ShowSphere. All rights reserved.</p>

        <p>Your World. Your Shows.</p>
      </footer>

    </main>
  );
}
