# Viva Prep — Library Book Management System (Set B)

Goal: be able to walk through any file below out loud, in your own words, and answer "why did you do it this way" for each decision. Nothing here is exotic — every choice maps directly to a line in the exam paper.

---

## 1. The big picture (say this first if asked "walk me through your project")

Three moving pieces, talking over HTTP:

```
React (Vite, port 5173/5174)  →  fetch()  →  Express API (port 5100)  →  Mongoose  →  MongoDB (port 27017)
```

- **frontend/** — React app. Three routes, three pages, all styled from shared CSS variables.
- **backend/** — Express REST API. Three layers: routes → controllers → models.
- **MongoDB** — three collections: `books`, `members`, `borrowings`, the last two linked by ObjectId references.

If asked "why Express and not something else" — it's what the paper's Task 3 names explicitly (custom middleware, REST endpoints), and it's the standard minimal Node HTTP framework, nothing fancier needed for 3 endpoints.

---

## 2. Backend walkthrough

### `server.js` — the assembly point

```js
app.use(cors());
app.use(express.json());
app.use(requestLogger);
...
app.use('/api/v1/books', booksRouter);
app.use('/api/v1/borrowings', borrowingsRouter);
app.use(notFound);
app.use(errorHandler);
```

**Order matters and you should be able to explain why:**
- `cors()` first — so cross-origin requests (frontend on a different port) aren't rejected before anything else runs.
- `express.json()` before the routes — parses the request body into `req.body`; without it `req.body` is `undefined` and POST /borrowings would break.
- `requestLogger` before the routes — logs every request, including ones that later 404.
- `notFound` **after** all real routes — Express falls through unmatched routes to it only if nothing above matched.
- `errorHandler` **last, always** — Express identifies error-handling middleware by it taking 4 arguments `(err, req, res, next)`. If it's not last, errors thrown earlier in the chain won't reach it.

`connectDB()` is awaited **before** `app.listen()` — the server refuses to start accepting requests until Mongo is actually connected, rather than accepting requests that would immediately fail.

### `middleware/requestLogger.js`
Logs `[METHOD] [PATH] [TIMESTAMP]` for every request — the exact format Task 3 asks for. It's a one-liner: `console.log` then `next()` to hand off to the next middleware.

### `middleware/errorHandler.js` — the one you'll get asked about most
Every controller wraps its logic in `try { ... } catch (err) { next(err); }`. Calling `next(err)` (with an argument) skips straight to error-handling middleware, bypassing any other routes. `errorHandler` then inspects **what kind** of error it is and turns it into clean JSON instead of leaking a raw stack trace to the client:

| Error | When it happens | Response |
|---|---|---|
| `ValidationError` | Mongoose schema validation fails (e.g. missing `title`) | 400, joined message text |
| `code === 11000` | Duplicate key (e.g. two books with the same ISBN) | 400, "That X is already in use." |
| `CastError` | Malformed value, e.g. an invalid ObjectId in a URL | 400, "Invalid value for X" |
| anything else | unexpected error | 500 |

This is also literally the evidence for Task 5's "demonstrate a validation failure" — `scripts/seed.js` deliberately triggers a `ValidationError` (missing title) and an invalid enum value, then prints the same structured JSON the API would return.

### Models (`models/Book.js`, `Member.js`, `Borrowing.js`)
Straightforward Mongoose schemas. Know these two things cold:
- `required: [true, 'message']` — the array form lets you set a custom error message, which is what shows up in the `ValidationError.errors` object the handler reads.
- `Borrowing.memberId` / `bookId` are `mongoose.Schema.Types.ObjectId` with `ref: 'Member'` / `ref: 'Book'`. That `ref` is what makes `.populate()` work later — it tells Mongoose which collection to look the id up in.

### `controllers/borrowingsController.js` — the trickiest piece, know this well
The exam's borrow **form** only collects `memberName` and `bookTitle` (plain text), but the borrowing **schema** requires real ObjectId references. `createBorrowing` bridges that gap:

1. Look up the `Book` by title (case-insensitive regex match).
2. Look up the `Member` by name; if none exists, **create one on the fly** with an auto-generated placeholder email (`slugify(name).timestamp@library.local`) — because the form doesn't collect email, but the schema requires it to be unique.
3. Create the `Borrowing` referencing both real `_id`s.
4. `.populate()` the result before sending it back, so the frontend gets full `book`/`member` objects instead of bare ids.

If asked "why auto-create a member instead of requiring one to exist first" — because the exam's Task 2 form only has member name + book title fields; requiring a separate member-registration step wasn't in the spec.

### `routes/*.js`
Thin — just wire an HTTP verb + path to a controller function. No logic lives here on purpose (keeps routing and business logic separate).

---

## 3. Frontend walkthrough

### Routing (`App.jsx`, `main.jsx`)
`<BrowserRouter>` wraps the app in `main.jsx`; `App.jsx` defines three `<Route>`s. Links use React Router's `<Link>` instead of `<a>` — that's what makes navigation happen without a full page reload (Task 2's explicit requirement).

### `api.js` — one file, every network call
Every fetch goes through here instead of being scattered across components. `BASE_URL` comes from `import.meta.env.VITE_API_BASE_URL` (a Vite env var) so the backend URL isn't hardcoded. `handleResponse` centralizes error handling: if `res.ok` is false, it throws using the backend's `{ error: "..." }` message — that's why your error toasts show meaningful text instead of "Failed to fetch."

### `pages/BooksPage.jsx` — the `useEffect` data-fetch pattern
```js
const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => { loadBooks(); }, [loadBooks]);
```
Three states, exactly what Task 4 asks for. `loadBooks` is wrapped in `useCallback` so the `useEffect` dependency array is stable (doesn't re-run on every render). Nothing in the JSX is hardcoded — every book comes from the live `data` array from the API.

### `pages/BorrowPage.jsx` — controlled form
Four `useState` fields, each bound as `value={x} onChange={e => setX(e.target.value)}` — that's what "controlled" means: React state is the single source of truth for the input, not the DOM. The paragraph above the form re-renders live from `memberName`/`bookTitle` state as you type, which is the proof-of-wiring the exam wants ("at least two state values used meaningfully").

### `components/NavBar.jsx`, `BookCard.jsx`
`BookCard` is a pure presentational component — four props in, JSX out, no state, no API calls. `NavBar` reads the current route via `useLocation()` to highlight the active link.

---

## 4. Likely viva questions, short answers

**Q: What happens if I POST a borrowing with a book title that doesn't exist?**
A: `Book.findOne(...)` returns `null`, the controller responds `400` with `"No book found with title ..."` before ever touching the `Borrowing` model.

**Q: What happens if two requests come in with the same ISBN?**
A: The unique index on `Book.isbn` rejects the second insert with a MongoDB error `code 11000`; `errorHandler` catches that specifically and returns a clean 400.

**Q: Why `useCallback` around `loadBooks`?**
A: Without it, `loadBooks` is a new function reference every render, which would make the `useEffect([loadBooks])` dependency change every render and refetch in a loop.

**Q: Why does the error handler take 4 arguments even though `next` is unused?**
A: That's how Express *identifies* error-handling middleware — arity (4 params) is the signal, not a naming convention. Removing the unused `next` param would break it, which is why there's an eslint-disable comment on that line.

**Q: How would you add a `PATCH /borrowings/:id` to mark something returned?**
A: New route in `routes/borrowings.js`, new controller function doing `Borrowing.findByIdAndUpdate(id, { status: 'returned' })` wrapped in try/catch calling `next(err)` on failure — same pattern as the existing two endpoints.

**Q: Why sparse+unique on `Book.isbn`?**
A: `unique: true` alone would reject multiple books with no ISBN (both `null` would collide); `sparse: true` tells MongoDB to only enforce uniqueness among documents where the field actually exists.
