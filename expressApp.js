import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

// Initial movie catalog (in-memory storage for Part A)
const movies = [
  {
    id: 1,
    title: "Space Voyager",
    language: "English",
    genre: "Sci-Fi",
    ticketPrice: 250,
    seatsAvailable: 40
  },
  {
    id: 2,
    title: "Dil Ka Safar",
    language: "Hindi",
    genre: "Romance",
    ticketPrice: 200,
    seatsAvailable: 0
  },
  {
    id: 3,
    title: "Laugh Riot",
    language: "Hindi",
    genre: "Comedy",
    ticketPrice: 180,
    seatsAvailable: 25
  }
];

const isNonEmptyString = (value) =>
  typeof value === "string" && value.trim().length > 0;

// Q1. HTML responses
app.get("/", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Starlight Cinema - Welcome</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          margin: 0;
          padding: 40px 20px;
          background: #f4f6f8;
          color: #1f2933;
        }
        .card {
          max-width: 680px;
          margin: 0 auto;
          background: #ffffff;
          padding: 32px;
          border-radius: 10px;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
        }
        h1 { margin-top: 0; color: #0f4c81; }
        a { color: #0f4c81; text-decoration: none; font-weight: bold; margin-right: 16px; }
        a:hover { text-decoration: underline; }
        ul { line-height: 1.8; }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>Welcome to Starlight Cinema</h1>
        <p>Book your favorite movie shows quickly and manage screenings with our Cinema Ticket Booking API.</p>
        <p>
          <a href="/contact">Contact &amp; Show Timings</a>
          <a href="/movies">View All Movies (JSON)</a>
          <a href="/movies/available">Available Movies (JSON)</a>
        </p>
        <h3>Quick API Routes</h3>
        <ul>
          <li><code>GET /movies</code> &ndash; List all movies</li>
          <li><code>GET /movies/available</code> &ndash; List movies with seats available</li>
          <li><code>GET /movies/:id</code> &ndash; Get a movie by ID</li>
          <li><code>POST /movies</code> &ndash; Add a new movie</li>
          <li><code>PUT /movies/:id</code> &ndash; Update a movie by ID</li>
          <li><code>DELETE /movies/:id</code> &ndash; Delete a movie by ID</li>
        </ul>
      </div>
    </body>
    </html>
  `);
});

app.get("/contact", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Starlight Cinema - Contact</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          margin: 0;
          padding: 40px 20px;
          background: #f4f6f8;
          color: #1f2933;
        }
        .card {
          max-width: 680px;
          margin: 0 auto;
          background: #ffffff;
          padding: 32px;
          border-radius: 10px;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
        }
        h1 { margin-top: 0; color: #0f4c81; }
        ul { line-height: 1.8; }
        a { color: #0f4c81; text-decoration: none; font-weight: bold; }
        a:hover { text-decoration: underline; }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>Starlight Cinema</h1>
        <p><strong>Address:</strong> 42 MG Road, Sector 18, Noida, Uttar Pradesh 201301</p>
        <p><strong>Phone:</strong> +91 98765 43210</p>
        <h3>Show Timings</h3>
        <ul>
          <li>Morning Show: 10:00 AM</li>
          <li>Matinee Show: 1:30 PM</li>
          <li>Evening Show: 5:00 PM</li>
          <li>Night Show: 8:30 PM</li>
        </ul>
        <p><a href="/">&larr; Back to Home</a></p>
      </div>
    </body>
    </html>
  `);
});

// Q2. JSON responses
app.get("/movies", (req, res) => {
  res.status(200).json(movies);
});

// Must be defined before /movies/:id so "available" is not treated as an :id parameter
app.get("/movies/available", (req, res) => {
  const availableMovies = movies.filter((movie) => movie.seatsAvailable > 0);
  res.status(200).json(availableMovies);
});

app.get("/movies/:id", (req, res) => {
  const movieId = Number(req.params.id);
  const movie = movies.find((item) => item.id === movieId);

  if (!movie) {
    return res.status(404).json({ message: `Movie with id ${req.params.id} not found` });
  }

  return res.status(200).json(movie);
});

// Q3. Add, update and delete movies
app.post("/movies", (req, res) => {
  const { id, title, language, genre, ticketPrice, seatsAvailable } = req.body ?? {};

  const hasMissingField =
    id === undefined ||
    id === null ||
    id === "" ||
    title === undefined ||
    language === undefined ||
    genre === undefined ||
    ticketPrice === undefined ||
    ticketPrice === null ||
    ticketPrice === "" ||
    seatsAvailable === undefined ||
    seatsAvailable === null ||
    seatsAvailable === "";

  if (hasMissingField) {
    return res.status(400).json({
      message: "All fields are required: id, title, language, genre, ticketPrice, seatsAvailable"
    });
  }

  if (
    !isNonEmptyString(title) ||
    !isNonEmptyString(language) ||
    !isNonEmptyString(genre)
  ) {
    return res.status(400).json({
      message: "title, language, and genre must be non-empty strings"
    });
  }

  if (typeof id !== "number" || !Number.isFinite(id)) {
    return res.status(400).json({
      message: "id must be a valid number"
    });
  }

  if (typeof ticketPrice !== "number" || !Number.isFinite(ticketPrice) || ticketPrice <= 0) {
    return res.status(400).json({
      message: "ticketPrice must be a positive number"
    });
  }

  if (
    typeof seatsAvailable !== "number" ||
    !Number.isFinite(seatsAvailable) ||
    seatsAvailable < 0
  ) {
    return res.status(400).json({
      message: "seatsAvailable must be a non-negative number"
    });
  }

  const existingMovie = movies.find((movie) => movie.id === id);
  if (existingMovie) {
    return res.status(409).json({
      message: `Movie with id ${id} already exists`
    });
  }

  const newMovie = {
    id,
    title: title.trim(),
    language: language.trim(),
    genre: genre.trim(),
    ticketPrice,
    seatsAvailable
  };

  movies.push(newMovie);

  return res.status(201).json({
    message: "Movie added successfully",
    movie: newMovie
  });
});

app.put("/movies/:id", (req, res) => {
  const movieId = Number(req.params.id);
  const movieIndex = movies.findIndex((item) => item.id === movieId);

  if (movieIndex === -1) {
    return res.status(404).json({ message: `Movie with id ${req.params.id} not found` });
  }

  const { title, language, genre, ticketPrice, seatsAvailable } = req.body ?? {};

  if (title !== undefined && !isNonEmptyString(title)) {
    return res.status(400).json({ message: "title must be a non-empty string" });
  }
  if (language !== undefined && !isNonEmptyString(language)) {
    return res.status(400).json({ message: "language must be a non-empty string" });
  }
  if (genre !== undefined && !isNonEmptyString(genre)) {
    return res.status(400).json({ message: "genre must be a non-empty string" });
  }
  if (
    ticketPrice !== undefined &&
    (typeof ticketPrice !== "number" || !Number.isFinite(ticketPrice) || ticketPrice <= 0)
  ) {
    return res.status(400).json({ message: "ticketPrice must be a positive number" });
  }
  if (
    seatsAvailable !== undefined &&
    (typeof seatsAvailable !== "number" || !Number.isFinite(seatsAvailable) || seatsAvailable < 0)
  ) {
    return res.status(400).json({ message: "seatsAvailable must be a non-negative number" });
  }

  const currentMovie = movies[movieIndex];
  const updatedMovie = {
    id: currentMovie.id, // id cannot be changed
    title: title !== undefined ? title.trim() : currentMovie.title,
    language: language !== undefined ? language.trim() : currentMovie.language,
    genre: genre !== undefined ? genre.trim() : currentMovie.genre,
    ticketPrice: ticketPrice !== undefined ? ticketPrice : currentMovie.ticketPrice,
    seatsAvailable: seatsAvailable !== undefined ? seatsAvailable : currentMovie.seatsAvailable
  };

  movies[movieIndex] = updatedMovie;

  return res.status(200).json({
    message: "Movie updated successfully",
    movie: updatedMovie
  });
});

app.delete("/movies/:id", (req, res) => {
  const movieId = Number(req.params.id);
  const movieIndex = movies.findIndex((item) => item.id === movieId);

  if (movieIndex === -1) {
    return res.status(404).json({ message: `Movie with id ${req.params.id} not found` });
  }

  const [deletedMovie] = movies.splice(movieIndex, 1);

  return res.status(200).json({
    message: "Movie deleted successfully",
    movie: deletedMovie
  });
});

// Q4. Error handling: unknown routes
app.use((req, res) => {
  res.status(404).json({
    message: `Route ${req.method} ${req.originalUrl} not found`
  });
});

// Q4. Error handling: invalid JSON and other server errors
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      message: "Invalid JSON in request body"
    });
  }

  console.error("Server error:", err);
  return res.status(500).json({
    message: "Internal server error"
  });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
