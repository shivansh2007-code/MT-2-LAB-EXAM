// Part B: MongoDB Queries for Cinema Ticket Booking Application (cinemaDB)
// Run in mongosh or MongoDB Compass (Playgrounds / Shell)

// Switch to cinemaDB (equivalent in interactive mongosh: use cinemaDB)
use("cinemaDB");

// Uncomment the line below if re-running the script from scratch
// db.movies.drop();

db.movies.insertMany([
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
  },
  {
    id: 4,
    title: "Dark Alley",
    language: "English",
    genre: "Thriller",
    ticketPrice: 220,
    seatsAvailable: 10
  },
  {
    id: 5,
    title: "Gaon Ki Kahani",
    language: "Hindi",
    genre: "Drama",
    ticketPrice: 150,
    seatsAvailable: 30
  },
  {
    id: 6,
    title: "Jungle Quest",
    language: "English",
    genre: "Adventure",
    ticketPrice: 230,
    seatsAvailable: 0
  }
]);

// Q5. New release
// Insert a new Hindi Sci-Fi movie: id 7, "Time Loop", ticketPrice 210, seatsAvailable 35.
// Then display all Hindi movies.
db.movies.insertOne({
  id: 7,
  title: "Time Loop",
  language: "Hindi",
  genre: "Sci-Fi",
  ticketPrice: 210,
  seatsAvailable: 35
});

db.movies.find({ language: "Hindi" });

// Q6. Ticket price search
// Display only the title and ticketPrice of movies with ticketPrice from 180 to 230, both included.
db.movies.find(
  { ticketPrice: { $gte: 180, $lte: 230 } },
  { _id: 0, title: 1, ticketPrice: 1 }
);

// Q7. Family shows
// List the Comedy and Drama movies that have more than 20 seatsAvailable, sorted by title from A to Z.
db.movies.find({
  genre: { $in: ["Comedy", "Drama"] },
  seatsAvailable: { $gt: 20 }
}).sort({ title: 1 });

// Q8. Price revision
// Increase the ticketPrice of every English movie by 20.
// Then add the tag "blockbuster" to the movie with id 1, without creating duplicate tags.
db.movies.updateMany(
  { language: "English" },
  { $inc: { ticketPrice: 20 } }
);

db.movies.updateOne(
  { id: 1 },
  { $addToSet: { tags: "blockbuster" } }
);

// Verify Q8 updates
db.movies.find({ language: "English" });

// Q9. End-of-day seat update
// Using a single bulkWrite() call, perform these operations in order:
// 1. Insert a movie with id 8, using details of your choice.
// 2. Reduce seatsAvailable of movie 3 by 2.
// 3. Set the ticketPrice of movie 25 to 260, creating the record if it does not exist.
// 4. Delete all movies with zero seatsAvailable.
db.movies.bulkWrite(
  [
    {
      insertOne: {
        document: {
          id: 8,
          title: "Midnight Echo",
          language: "English",
          genre: "Mystery",
          ticketPrice: 240,
          seatsAvailable: 18
        }
      }
    },
    {
      updateOne: {
        filter: { id: 3 },
        update: { $inc: { seatsAvailable: -2 } }
      }
    },
    {
      updateOne: {
        filter: { id: 25 },
        update: { $set: { ticketPrice: 260 } },
        upsert: true
      }
    },
    {
      deleteMany: {
        filter: { seatsAvailable: 0 }
      }
    }
  ],
  { ordered: true }
);

// Final verification of all remaining records
db.movies.find().sort({ id: 1 });
