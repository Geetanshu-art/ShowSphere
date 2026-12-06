
require("dotenv").config();

const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");
const Movie = require("./models/Movie");

const movies = [
  {
    title: "Dhurandhar",
    description: "An action-packed spy thriller.",
    genre: ["Action", "Thriller"],
    language: "Hindi",
    duration: 214,
    rating: 9.3,
    poster: "https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/dhurandhar-et00473241-1764571315.jpg"
  },
  {
    title: "Spider-Man: Brand New Day",
    description: "Spider-Man returns for a brand-new adventure.",
    genre: ["Action", "Adventure", "Sci-Fi"],
    language: "English",
    duration: 120,
    rating: 0,
    poster: "https://spidermanbrandnewday.movie/assets/images/ipadbannerportrait.jpg"
  },
  {
    title: "The Conjuring",
    description: "A supernatural horror story.",
    genre: ["Horror", "Thriller"],
    language: "English",
    duration: 112,
    rating: 7.9,
    poster: "https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg"
  },
  {
    title: "Shiddat",
    description: "A romantic drama about love and passion.",
    genre: ["Romance", "Drama"],
    language: "Hindi",
    duration: 146,
    rating: 7.0,
    poster: "https://m.media-amazon.com/images/M/MV5BN2U2NzcyYWQtYWRkNi00NWE2LWFlN2UtMjY0MzJkMWQzZDI2XkEyXkFqcGdeQXVyMTI1NDEyNTM5._V1_FMjpg_UX1000_.jpg"
  },
  {
    title: "418",
    description: "A mysterious cinematic experience.",
    genre: ["Horror", "Thriller"],
    language: "Telugu",
    duration: 148,
    rating: 8.0,
    poster: "https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/418-et00509047-1792747328.jpg"
  },
  {
    title: "The Godfather",
    description: "An iconic crime drama about family and power.",
    genre: ["Crime", "Drama"],
    language: "English",
    duration: 175,
    rating: 9.2,
    poster: "https://www.originalfilmart.com/cdn/shop/products/godfather_1972_linen_english_one_sheet_original_film_art_2e71624a-567d-409f-943b-7ead5294789f_1600x.jpg?v=1608248466"
  },
  {
    title: "Avengers: Endgame",
    description: "Earth's mightiest heroes unite for an epic battle.",
    genre: ["Action", "Adventure", "Fantasy"],
    language: "English",
    duration: 182,
    rating: 8.9,
    poster: "https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/avengers-end-game-et00090482-07-12-2018-06-50-21.jpg"
  },
  {
    title: "The Odyssey",
    description: "An epic adventure inspired by the legendary Greek tale.",
    genre: ["Action", "Adventure", "Fantasy"],
    language: "English",
    duration: 175,
    rating: 9.2,
    poster: "https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/the-odyssey-et00507924-1784185317.jpg"
  }
];

const seedMovies = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    for (const movieData of movies) {
      await Movie.findOneAndUpdate(
        { title: movieData.title },
        { $set: movieData },
        { upsert: true, new: true, runValidators: true }
      );
    }

    console.log("Movies and posters updated successfully!");
  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB Disconnected");
  }
};

seedMovies();
