# Toi Planner

A web app for planning a Kazakh toi. The family adds a toi and its guests, each guest answers through a personal link, and the family sees who is coming.

**Course:** VR 113153 Web Development II (KazGUU), Group Project, team 3

**Team:** Iliyas Yelubay ([majitiliyas](https://github.com/majitiliyas)) and Arman Ospanov ([armannq](https://github.com/armannq))

**Repository:** https://github.com/majitiliyas/toi-planner

## Who it is for

- **Organisers**: a family preparing a wedding, sundet toi, tusau kesu or anniversary.
- **Guests**: they open a link from WhatsApp on a phone and answer without an account.

## Features

- Create, view, edit and delete **tois**, **guests** and **gifts**.
- Search tois by title or hall, filter by type, sort by date or budget, 6 tois per page.
- Personal invitation link `/rsvp/<code>` for every guest, with a "Copy link" button.
- A guest says "I will come" or "I can't come", gives the number of adults and kids and leaves a comment. The answer can be changed until the toi.
- The toi page counts adults, kids, declined and not answered, and sums the value of gifts.
- Server-side validation: the form comes back with messages and the typed values.
- Own 404 and 500 pages, a confirmation before every delete.
- Works on a phone.

There is no login, so no test account is needed.

## Technologies

Node.js, Express 5, EJS, MongoDB, Mongoose 9, dotenv, method-override, plain CSS and JavaScript, nodemon for development. Fonts: Cormorant Garamond and Manrope from Google Fonts.

## Setup

You need Node.js 20.19 or newer and a running MongoDB (local or Atlas). We developed with Node.js 24 and MongoDB 9.

```bash
git clone https://github.com/majitiliyas/toi-planner.git
cd toi-planner
npm install
cp .env.example .env
node seed.js
npm start
```

Then open http://localhost:3000.

| Variable in `.env` | Meaning | Value in `.env.example` |
|---|---|---|
| `PORT` | port of the server | `3000` |
| `MONGO_URI` | address of the database | `mongodb://127.0.0.1:27017/toi_planner` |

`node seed.js` **deletes all tois, guests and gifts** in that database and adds sample data: 12 tois, 25 guests and 11 gifts.

`npm run dev` starts the server with nodemon.

## Structure (MVC)

```
app.js              Express setup, middleware, routes
config/db.js        connection to MongoDB
models/             Toi, Guest, Gift
controllers/        toi, guest, gift, rsvp
routes/             one Express router for each controller
middleware/         404 and central error handler
helpers/            date and money format, form errors
views/partials/     header, footer, icons, ornaments, form errors
views/pages/        pages
public/             CSS, browser JavaScript, favicon
seed.js             sample data
```

## Routes

| Method | Path | Action |
|---|---|---|
| GET | `/tois` | list with search, filter, sort, pagination |
| GET, POST | `/tois/new`, `/tois` | form and create |
| GET | `/tois/:id` | toi with guests, gifts and counters |
| GET, PUT | `/tois/:id/edit`, `/tois/:id` | edit and update |
| DELETE | `/tois/:id` | delete the toi with its guests and gifts |
| GET, POST | `/guests/new?toi=:id`, `/guests` | form and create |
| GET | `/guests/:id` | guest with invitation link and gifts |
| GET, PUT | `/guests/:id/edit`, `/guests/:id` | edit and update |
| DELETE | `/guests/:id` | delete the guest and their gifts |
| POST | `/gifts` | add a gift |
| GET | `/gifts/:id` | gift details with its guest and toi |
| GET, PUT, DELETE | `/gifts/:id/edit`, `/gifts/:id` | edit, update, delete |
| GET, PUT | `/rsvp/:code` | invitation page and answer of the guest |

HTML forms send only GET and POST, so PUT and DELETE go through `method-override` (`?_method=PUT`).

## Database

![Database diagram: a Toi has many Guests and Gifts, a Guest has many Gifts](docs/database-diagram.svg)

`Guest.toi`, `Gift.toi` and `Gift.guest` are `ObjectId` references and are read with `populate()`. The editable diagram is in [docs/database-diagram.drawio](docs/database-diagram.drawio).

## Work split

| Iliyas Yelubay | Arman Ospanov |
|---|---|
| Project setup, database connection, error handling | Gift model and gift pages |
| Toi model and its create, view, edit, delete | Gift details page, RSVP page with the personal link |
| Search, filter, sort, pagination | "Copy link" and "-/+" buttons |
| Guest model and guest pages, guest counters | |
| Seed data, project plan, database diagram | |
| Visual design of all pages, including the RSVP and gift pages | |

The Git history shows the same split.

## Screenshots

### All tois
![List of tois with search, filter and sort](docs/screenshots/home.png)

### One toi
![Toi page with counters and the guest table](docs/screenshots/toi.png)

### Guest
![Guest page with the invitation link and gifts](docs/screenshots/guest.png)

### Invitation on a phone
<img src="docs/screenshots/invitation.png" alt="Invitation page with the two answer buttons" width="360">

### New toi and 404
![Form for a new toi](docs/screenshots/new-toi.png)
![404 page](docs/screenshots/not-found.png)

## Sources

- Code structure follows the course lectures (Lecture 24, Mongoose MVC).
- Documentation: [Express](https://expressjs.com), [EJS](https://ejs.co), [Mongoose](https://mongoosejs.com/docs/guide.html), [MongoDB](https://www.mongodb.com/docs/).
- Design: our design file, made with AI (see the declaration below).

## AI declaration

**Tools.** Claude and Claude Code (Anthropic).

**Share of code that started as AI output.** Almost all of it: the back end, the views, the CSS, the browser JavaScript and the seed data were written by Claude from our prompts. The design mockups were also made with AI.

**Written mainly by hand.** No part of the code. The idea of the application, the choice of features and of the design were our decisions. Most automatic checks were run by Claude Code.

**How we checked.** The details, including the mistakes of the AI and their fixes, are in [AI_LOG.md](AI_LOG.md).

We confirm that both of us understand all the code of this project and can explain it.

| Name | Signature | Date |
|---|---|---|
| Iliyas Yelubay | Iliyas Yelubay | 14.12.2026 |
| Arman Ospanov | Arman Ospanov | 16.12.2026 |
