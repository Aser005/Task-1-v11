# Task 1 (Variant): Campus Events API

You are building the backend for a campus events board. Anyone can add, browse, update and delete events. There is no login.

Use **Express** and **MongoDB (Mongoose)** only. There is no frontend and no SQL.

---

## What's already done for you

The project already contains a complete **Product** CRUD API:

- `models/product.model.js`
- `controllers/product.controller.js`
- `routes/product.route.js`
- `index.js`: app setup, the database connection, and the `/api/products` router

Read these files first. They are your worked example: your event code should have the same structure (one function per route: DB call, then response).

**Do not change the Product code.**

---

## Project structure

```
simple-crud/
├── controllers/
│   ├── product.controller.js     (given)
│   └── event.controller.js       (you create)
├── models/
│   ├── product.model.js          (given)
│   └── event.model.js            (you create)
├── routes/
│   ├── product.route.js          (given)
│   └── event.route.js            (you create)
├── index.js                      (you add one line to mount your router)
├── package.json
└── .gitignore
```

---

## Setup

1. Install Node.js (LTS) and Git.
2. **Fork** this repository to your own GitHub account (the "Fork" button, top right). Do all of your work in your fork.
3. Clone **your fork** (not the original repository), then run:

```
git clone https://github.com/<your-username>/<repo-name>.git
cd <repo-name>
npm install
```

4. Create a file called `.env` in the project root (it must be listed in `.gitignore`, never commit it):

```
PORT=3000
MONGO_URI=<the connection string given in class>
```

5. Start the server:

```
npm run dev
```

If your project has no `dev` script, use `node index.js` instead.

6. Test your endpoints with Postman, Insomnia or Thunder Client.

> Note: everyone shares the same database cluster. Use distinctive event titles when testing so you don't collide with a classmate's data.

---

## What you need to build

Create three new files, then mount your router in `index.js` at `/api/events`.

### 1. The Event model: `models/event.model.js`

| field | type | rules |
|---|---|---|
| `title` | String | required, trimmed |
| `description` | String | optional |
| `date` | Date | required |
| `location` | String | required (e.g. "Hall B") |
| `capacity` | Number | required, `min: 1` |
| `category` | String | enum: `academic`, `social`, `sports`, `career`, `other`; default `other` |
| `isFree` | Boolean | default `true` |
| `price` | Number | `min: 0`, default `0` |

Requirements:

- Add the `{ timestamps: true }` schema option.
- Add a **compound unique index** so the same title can't be scheduled twice on the same date. Think about which fields it should include.
- Use Mongoose's built-in validators only. **Do not use Joi.**

### 2. Controller and routes

Write one function per route in `controllers/event.controller.js`, and wire them in `routes/event.route.js`. Choose the paths and HTTP methods yourself, following REST conventions.

| action | success response |
|---|---|
| Create an event | `201` with the created event |
| Get all events | `200` with an array of events |
| Get one event by id | `200` with the event |
| Update an event by id | `200` with the **updated** event |
| Delete an event by id | `200` with a confirmation message |

Rules:

- If the id is valid but no event exists, respond `404` with `{ "message": "Event not found" }`.
- Wrap each handler in `try/catch`. Return `500` with the error message for unexpected errors.
- On update, Mongoose validation must still run (for example, a `capacity` of 0 must be rejected). Find out which option is needed.
- On a duplicate event, respond `409` instead of `500`. Find out which error code MongoDB uses for this.

### 3. Stretch goal: filtering

Support query-string filtering on top of the base "get all events" route:

```
GET /api/events?category=sports&isFree=true
```

Only apply the conditions the client actually sent. With no query string, the route must still return every event.

Hint: query-string values always arrive as text. Think about what that means for `isFree`.

### 4. Stretch goal: upcoming events

Add a route that returns only events whose `date` is in the future, sorted soonest first:

```
GET /api/events/upcoming
```

Make sure this route is not swallowed by your `/:id` route. Find out why the order of your routes matters.

---

## Testing checklist

Before you submit, make sure you can show each of these working:

- [x] Create an event, and get `201` with the saved document
- [x] Create the same event twice, and get `409`
- [x] Create an event with `capacity: 0`, and get a validation error
- [x] Create an event with a missing `title`, and get a validation error
- [x] Get all events
- [x] Get one event by a valid id
- [x] Get an event with a valid id that doesn't exist, and get `404`
- [x] Update an event, and the response shows the **new** values
- [x] Update an event with `capacity: 0`, and it is rejected
- [x] Delete an event, then confirm it is gone
- [x] (Stretch) Filtering returns the right subset
- [x] (Stretch) `/upcoming` returns future events only, soonest first

---

## Submission

1. Work in your fork, and commit regularly with clear messages. Your commit history shows your own work.
2. Push your commits to your fork:

3. In your fork, add a short section called `## API Examples` at the end of this README with **one example request and response for each route**.
4. Open a **pull request** from your fork to the `main` branch of the original repository. In the pull request description, write your full name and your student ID.
5. Make sure `.env` is not committed. If you accidentally pushed it, tell your instructor right away.

Do not edit the Product files. Pull requests that change them will be sent back.

---

## AI use

You're expected to use AI tools while building this. That's fine and expected.

But you remain responsible for all of the code you submit. You must be able to explain, for **any line in your controller**, why it's there and what happens if you delete it. We will ask.

---

## Test Results

Every item from the testing checklist was run against the running server (`node index.js`) connected to a real MongoDB database. The requests and responses below are copied exactly from that run.

### 1. Create an event, and get `201` with the saved document

**Request**

```http
POST /api/events
Content-Type: application/json

{
  "title": "Hackathon Kickoff",
  "description": "24h coding challenge",
  "date": "2027-03-15T10:00:00.000Z",
  "location": "Hall B",
  "capacity": 120,
  "category": "academic"
}
```

**Response:** `201`

```json
{
  "title": "Hackathon Kickoff",
  "description": "24h coding challenge",
  "date": "2027-03-15T10:00:00.000Z",
  "location": "Hall B",
  "capacity": 120,
  "category": "academic",
  "isFree": true,
  "price": 0,
  "_id": "6b09f5fbdc5bf7ff9d039e95",
  "createdAt": "2026-11-27T21:28:27.659Z",
  "updatedAt": "2026-11-27T21:28:27.659Z",
  "__v": 0
}
```

### 2. Create the same event twice, and get `409`

Sending the exact same body as above a second time. MongoDB rejects it with duplicate-key error `11000` (unique index on `title` + `date`), which the controller turns into `409`.

**Request**

```http
POST /api/events
Content-Type: application/json

{
  "title": "Hackathon Kickoff",
  "description": "24h coding challenge",
  "date": "2027-03-15T10:00:00.000Z",
  "location": "Hall B",
  "capacity": 120,
  "category": "academic"
}
```

**Response:** `409`

```json
{
  "message": "An event with this title already exists on this date"
}
```

### 3. Create an event with `capacity: 0`, and get a validation error

**Request**

```http
POST /api/events
Content-Type: application/json

{
  "title": "Tiny Meetup",
  "date": "2027-04-01T18:00:00.000Z",
  "location": "Room 101",
  "capacity": 0
}
```

**Response:** `400`

```json
{
  "message": "Event validation failed: capacity: Capacity must be at least 1"
}
```

### 4. Create an event with a missing `title`, and get a validation error

**Request**

```http
POST /api/events
Content-Type: application/json

{
  "date": "2027-04-01T18:00:00.000Z",
  "location": "Room 101",
  "capacity": 30
}
```

**Response:** `400`

```json
{
  "message": "Event validation failed: title: Please provide an event title"
}
```

### 5. Get all events

Before this call, four more events were created to have data for the other tests:

- `Football Final` (sports, 2027-01-20, isFree: true) → `201`
- `Tennis Tournament` (sports, 2027-05-10, isFree: false) → `201`
- `Career Fair 2025` (career, 2025-10-05, isFree: true) → `201`
- `Old Board Games Night` (social, 2027-02-02, isFree: true) → `201`

**Request**

```http
GET /api/events
```

**Response:** `200`

```json
[
  {
    "_id": "6b09f5fbdc5bf7ff9d039e95",
    "title": "Hackathon Kickoff",
    "description": "24h coding challenge",
    "date": "2027-03-15T10:00:00.000Z",
    "location": "Hall B",
    "capacity": 120,
    "category": "academic",
    "isFree": true,
    "price": 0,
    "createdAt": "2026-11-27T21:28:27.659Z",
    "updatedAt": "2026-11-27T21:28:27.659Z",
    "__v": 0
  },
  {
    "_id": "6b09f5fbdc5bf7ff9d039e99",
    "title": "Football Final",
    "date": "2027-01-20T16:00:00.000Z",
    "location": "Main Stadium",
    "capacity": 500,
    "category": "sports",
    "isFree": true,
    "price": 0,
    "createdAt": "2026-11-27T21:28:27.673Z",
    "updatedAt": "2026-11-27T21:28:27.673Z",
    "__v": 0
  },
  {
    "_id": "6b09f5fbdc5bf7ff9d039e9a",
    "title": "Tennis Tournament",
    "date": "2027-05-10T09:00:00.000Z",
    "location": "Tennis Courts",
    "capacity": 40,
    "category": "sports",
    "isFree": false,
    "price": 15,
    "createdAt": "2026-11-27T21:28:27.674Z",
    "updatedAt": "2026-11-27T21:28:27.674Z",
    "__v": 0
  },
  {
    "_id": "6b09f5fbdc5bf7ff9d039e9b",
    "title": "Career Fair 2025",
    "date": "2025-10-05T09:00:00.000Z",
    "location": "Hall A",
    "capacity": 300,
    "category": "career",
    "isFree": true,
    "price": 0,
    "createdAt": "2026-11-27T21:28:27.675Z",
    "updatedAt": "2026-11-27T21:28:27.675Z",
    "__v": 0
  },
  {
    "_id": "6b09f5fbdc5bf7ff9d039e9c",
    "title": "Old Board Games Night",
    "date": "2027-02-02T19:00:00.000Z",
    "location": "Student Lounge",
    "capacity": 25,
    "category": "social",
    "isFree": true,
    "price": 0,
    "createdAt": "2026-11-27T21:28:27.676Z",
    "updatedAt": "2026-11-27T21:28:27.676Z",
    "__v": 0
  }
]
```

### 6. Get one event by a valid id

**Request**

```http
GET /api/events/6b09f5fbdc5bf7ff9d039e95
```

**Response:** `200`

```json
{
  "_id": "6b09f5fbdc5bf7ff9d039e95",
  "title": "Hackathon Kickoff",
  "description": "24h coding challenge",
  "date": "2027-03-15T10:00:00.000Z",
  "location": "Hall B",
  "capacity": 120,
  "category": "academic",
  "isFree": true,
  "price": 0,
  "createdAt": "2026-11-27T21:28:27.659Z",
  "updatedAt": "2026-11-27T21:28:27.659Z",
  "__v": 0
}
```

### 7. Get an event with a valid id that doesn't exist, and get `404`

**Request**

```http
GET /api/events/64b7f0c2a1b2c3d4e5f60718
```

**Response:** `404`

```json
{
  "message": "Event not found"
}
```

### 8. Update an event, and the response shows the **new** values

Location changed from `Hall B` to `Hall C` and capacity from `120` to `150`. The response shows the new values because of `{ new: true }`.

**Request**

```http
PUT /api/events/6b09f5fbdc5bf7ff9d039e95
Content-Type: application/json

{
  "location": "Hall C",
  "capacity": 150
}
```

**Response:** `200`

```json
{
  "_id": "6b09f5fbdc5bf7ff9d039e95",
  "title": "Hackathon Kickoff",
  "description": "24h coding challenge",
  "date": "2027-03-15T10:00:00.000Z",
  "location": "Hall C",
  "capacity": 150,
  "category": "academic",
  "isFree": true,
  "price": 0,
  "createdAt": "2026-11-27T21:28:27.659Z",
  "updatedAt": "2026-11-27T21:28:27.688Z",
  "__v": 0
}
```

### 9. Update an event with `capacity: 0`, and it is rejected

Rejected because the update uses `{ runValidators: true }`.

**Request**

```http
PUT /api/events/6b09f5fbdc5bf7ff9d039e95
Content-Type: application/json

{
  "capacity": 0
}
```

**Response:** `400`

```json
{
  "message": "Validation failed: capacity: Capacity must be at least 1"
}
```

### 10. Delete an event, then confirm it is gone

**Request**

```http
DELETE /api/events/6b09f5fbdc5bf7ff9d039e9c
```

**Response:** `200`

```json
{
  "message": "Event deleted successfully"
}
```

Confirming it is gone:

**Request**

```http
GET /api/events/6b09f5fbdc5bf7ff9d039e9c
```

**Response:** `404`

```json
{
  "message": "Event not found"
}
```

### 11. (Stretch) Filtering returns the right subset

Of the 4 remaining events, only one is both `sports` and free.

**Request**

```http
GET /api/events?category=sports&isFree=true
```

**Response:** `200`

```json
[
  {
    "_id": "6b09f5fbdc5bf7ff9d039e99",
    "title": "Football Final",
    "date": "2027-01-20T16:00:00.000Z",
    "location": "Main Stadium",
    "capacity": 500,
    "category": "sports",
    "isFree": true,
    "price": 0,
    "createdAt": "2026-11-27T21:28:27.673Z",
    "updatedAt": "2026-11-27T21:28:27.673Z",
    "__v": 0
  }
]
```

And with `isFree=false`, only the paid sports event comes back:

**Request**

```http
GET /api/events?category=sports&isFree=false
```

**Response:** `200`

```json
[
  {
    "_id": "6b09f5fbdc5bf7ff9d039e9a",
    "title": "Tennis Tournament",
    "date": "2027-05-10T09:00:00.000Z",
    "location": "Tennis Courts",
    "capacity": 40,
    "category": "sports",
    "isFree": false,
    "price": 15,
    "createdAt": "2026-11-27T21:28:27.674Z",
    "updatedAt": "2026-11-27T21:28:27.674Z",
    "__v": 0
  }
]
```

### 12. (Stretch) `/upcoming` returns future events only, soonest first

`Career Fair 2025` (dated 2025-10-05, in the past) is excluded, and the rest are sorted by date ascending.

**Request**

```http
GET /api/events/upcoming
```

**Response:** `200`

```json
[
  {
    "_id": "6b09f5fbdc5bf7ff9d039e99",
    "title": "Football Final",
    "date": "2027-01-20T16:00:00.000Z",
    "location": "Main Stadium",
    "capacity": 500,
    "category": "sports",
    "isFree": true,
    "price": 0,
    "createdAt": "2026-11-27T21:28:27.673Z",
    "updatedAt": "2026-11-27T21:28:27.673Z",
    "__v": 0
  },
  {
    "_id": "6b09f5fbdc5bf7ff9d039e95",
    "title": "Hackathon Kickoff",
    "description": "24h coding challenge",
    "date": "2027-03-15T10:00:00.000Z",
    "location": "Hall C",
    "capacity": 150,
    "category": "academic",
    "isFree": true,
    "price": 0,
    "createdAt": "2026-11-27T21:28:27.659Z",
    "updatedAt": "2026-11-27T21:28:27.688Z",
    "__v": 0
  },
  {
    "_id": "6b09f5fbdc5bf7ff9d039e9a",
    "title": "Tennis Tournament",
    "date": "2027-05-10T09:00:00.000Z",
    "location": "Tennis Courts",
    "capacity": 40,
    "category": "sports",
    "isFree": false,
    "price": 15,
    "createdAt": "2026-11-27T21:28:27.674Z",
    "updatedAt": "2026-11-27T21:28:27.674Z",
    "__v": 0
  }
]
```

---

## API Examples

Base URL: `http://localhost:3000`

| Method | Path | Action |
|---|---|---|
| POST | `/api/events` | Create an event |
| GET | `/api/events` | Get all events (optional `?category=` and `?isFree=` filters) |
| GET | `/api/events/upcoming` | Get future events, soonest first |
| GET | `/api/events/:id` | Get one event |
| PUT | `/api/events/:id` | Update an event |
| DELETE | `/api/events/:id` | Delete an event |

### Create an event

**Request**

```http
POST /api/events
Content-Type: application/json

{
  "title": "Hackathon Kickoff",
  "description": "24h coding challenge",
  "date": "2027-03-15T10:00:00.000Z",
  "location": "Hall B",
  "capacity": 120,
  "category": "academic"
}
```

**Response:** `201`

```json
{
  "title": "Hackathon Kickoff",
  "description": "24h coding challenge",
  "date": "2027-03-15T10:00:00.000Z",
  "location": "Hall B",
  "capacity": 120,
  "category": "academic",
  "isFree": true,
  "price": 0,
  "_id": "6b09f5fbdc5bf7ff9d039e95",
  "createdAt": "2026-11-27T21:28:27.659Z",
  "updatedAt": "2026-11-27T21:28:27.659Z",
  "__v": 0
}
```

### Get all events (filtered)

**Request**

```http
GET /api/events?category=sports&isFree=true
```

**Response:** `200`

```json
[
  {
    "_id": "6b09f5fbdc5bf7ff9d039e99",
    "title": "Football Final",
    "date": "2027-01-20T16:00:00.000Z",
    "location": "Main Stadium",
    "capacity": 500,
    "category": "sports",
    "isFree": true,
    "price": 0,
    "createdAt": "2026-11-27T21:28:27.673Z",
    "updatedAt": "2026-11-27T21:28:27.673Z",
    "__v": 0
  }
]
```

### Get upcoming events

**Request**

```http
GET /api/events/upcoming
```

**Response:** `200`

```json
[
  {
    "_id": "6b09f5fbdc5bf7ff9d039e99",
    "title": "Football Final",
    "date": "2027-01-20T16:00:00.000Z",
    "location": "Main Stadium",
    "capacity": 500,
    "category": "sports",
    "isFree": true,
    "price": 0,
    "createdAt": "2026-11-27T21:28:27.673Z",
    "updatedAt": "2026-11-27T21:28:27.673Z",
    "__v": 0
  },
  {
    "_id": "6b09f5fbdc5bf7ff9d039e95",
    "title": "Hackathon Kickoff",
    "description": "24h coding challenge",
    "date": "2027-03-15T10:00:00.000Z",
    "location": "Hall C",
    "capacity": 150,
    "category": "academic",
    "isFree": true,
    "price": 0,
    "createdAt": "2026-11-27T21:28:27.659Z",
    "updatedAt": "2026-11-27T21:28:27.688Z",
    "__v": 0
  },
  {
    "_id": "6b09f5fbdc5bf7ff9d039e9a",
    "title": "Tennis Tournament",
    "date": "2027-05-10T09:00:00.000Z",
    "location": "Tennis Courts",
    "capacity": 40,
    "category": "sports",
    "isFree": false,
    "price": 15,
    "createdAt": "2026-11-27T21:28:27.674Z",
    "updatedAt": "2026-11-27T21:28:27.674Z",
    "__v": 0
  }
]
```

### Get one event

**Request**

```http
GET /api/events/6b09f5fbdc5bf7ff9d039e95
```

**Response:** `200`

```json
{
  "_id": "6b09f5fbdc5bf7ff9d039e95",
  "title": "Hackathon Kickoff",
  "description": "24h coding challenge",
  "date": "2027-03-15T10:00:00.000Z",
  "location": "Hall B",
  "capacity": 120,
  "category": "academic",
  "isFree": true,
  "price": 0,
  "createdAt": "2026-11-27T21:28:27.659Z",
  "updatedAt": "2026-11-27T21:28:27.659Z",
  "__v": 0
}
```

### Update an event

**Request**

```http
PUT /api/events/6b09f5fbdc5bf7ff9d039e95
Content-Type: application/json

{
  "location": "Hall C",
  "capacity": 150
}
```

**Response:** `200`

```json
{
  "_id": "6b09f5fbdc5bf7ff9d039e95",
  "title": "Hackathon Kickoff",
  "description": "24h coding challenge",
  "date": "2027-03-15T10:00:00.000Z",
  "location": "Hall C",
  "capacity": 150,
  "category": "academic",
  "isFree": true,
  "price": 0,
  "createdAt": "2026-11-27T21:28:27.659Z",
  "updatedAt": "2026-11-27T21:28:27.688Z",
  "__v": 0
}
```

### Delete an event

**Request**

```http
DELETE /api/events/6b09f5fbdc5bf7ff9d039e9c
```

**Response:** `200`

```json
{
  "message": "Event deleted successfully"
}
```

### Error responses

| Situation | Status | Body |
|---|---|---|
| Valid id, no event | `404` | `{ "message": "Event not found" }` |
| Same title on the same date | `409` | `{ "message": "An event with this title already exists on this date" }` |
| Validation fails (e.g. `capacity: 0`, missing `title`) | `400` | `{ "message": "<validation message>" }` |
| Any other error | `500` | `{ "message": "<error message>" }` |
