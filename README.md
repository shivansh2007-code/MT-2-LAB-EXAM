# MT2 Lab Examination (Set C) — Cinema Ticket Booking Application

Full Stack Development: Web Designing Workshop-3, Semester 3  
Technology: Node.js (ES Modules), Express.js, MongoDB

## Project Structure

```text
MT2-LABEXAM/
|-- package.json
|-- package-lock.json
|-- .gitignore
|-- README.md
|-- expressApp.js
|-- cinema.mongodb.js
|-- screenshots/
```

## Setup & Installation

```bash
npm install
```

## Part A: Express.js REST API (`expressApp.js`)

Start the server:

```bash
node expressApp.js
```

Expected console output:

```text
Express Server running at http://localhost:3000
```

You can also run `npm start`.

### Endpoints

| Method | Endpoint | Description | Success Status | Error Statuses |
| ------ | -------- | ----------- | -------------- | -------------- |
| `GET` | `/` | Welcome HTML page for Starlight Cinema | `200` | — |
| `GET` | `/contact` | Cinema name, address, and show timings in HTML | `200` | — |
| `GET` | `/movies` | Returns all movies as JSON | `200` | — |
| `GET` | `/movies/available` | Returns movies with `seatsAvailable > 0` | `200` | — |
| `GET` | `/movies/:id` | Returns a single movie by ID | `200` | `404` if not found |
| `POST` | `/movies` | Adds a new movie | `201` | `400` invalid/missing field or non-positive `ticketPrice`, `409` duplicate `id` |
| `PUT` | `/movies/:id` | Updates movie details without changing `id` | `200` | `400` invalid field, `404` if not found |
| `DELETE` | `/movies/:id` | Deletes a movie by ID | `200` | `404` if not found |
| `*` | Unknown route | Returns JSON error message | — | `404` |
| — | Invalid JSON body | Handled by error middleware | — | `400` (and `500` for other server errors) |

### Sample `POST /movies` Request Body

```json
{
  "id": 4,
  "title": "Mystery Manor",
  "language": "English",
  "genre": "Thriller",
  "ticketPrice": 210,
  "seatsAvailable": 35
}
```

Sample `201` response:

```json
{
  "message": "Movie added successfully",
  "movie": {
    "id": 4,
    "title": "Mystery Manor",
    "language": "English",
    "genre": "Thriller",
    "ticketPrice": 210,
    "seatsAvailable": 35
  }
}
```

## Part B: MongoDB Queries (`cinema.mongodb.js`)

Run `cinema.mongodb.js` in `mongosh` or MongoDB Compass (Playgrounds / Shell):

```bash
mongosh < cinema.mongodb.js
```

*(If running interactively in `mongosh`, switch database with `use cinemaDB`.)*

### Queries Summary & Expected Results (after running setup + Q5 to Q9 in order)

- **Q5. New release:** Inserts `id: 7` (`"Time Loop"`, Hindi, Sci-Fi, price `210`, seats `35`) and displays all 4 Hindi movies (`id: 2, 3, 5, 7`).
- **Q6. Ticket price search:** Displays only `title` and `ticketPrice` for movies with `ticketPrice` between `180` and `230` inclusive (5 movies: `Dil Ka Safar`, `Laugh Riot`, `Dark Alley`, `Jungle Quest`, `Time Loop`).
- **Q7. Family shows:** Lists `Comedy` and `Drama` movies with `seatsAvailable > 20`, sorted alphabetically by `title` (`Gaon Ki Kahani`, `Laugh Riot`).
- **Q8. Price revision:** Increases `ticketPrice` of all English movies by `20` (`id: 1 → 270`, `id: 4 → 240`, `id: 6 → 250`) and adds tag `"blockbuster"` to `id: 1` using `$addToSet`.
- **Q9. End-of-day seat update (`bulkWrite`, ordered):**
  1. Inserts `id: 8` (`"Midnight Echo"`, English, Mystery, price `240`, seats `18`).
  2. Reduces `seatsAvailable` of movie `3` by `2` (`25 → 23`).
  3. Upserts movie `25` with `ticketPrice: 260`.
  4. Deletes all movies with `seatsAvailable: 0` (`id: 2` and `id: 6`).
  - Final remaining movies (7 records): `id: 1, 3, 4, 5, 7, 8, 25`.

## Verification & Screenshots

Automated API test output from verifying all 20 route and error-handling cases is saved in [`screenshots/api-test-output.txt`](screenshots/api-test-output.txt). See [`screenshots/README.md`](screenshots/README.md) for the checklist of browser, Postman, and MongoDB screenshots to capture for the examiner demonstration.
