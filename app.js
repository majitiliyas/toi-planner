import express from "express";
import dotenv from "dotenv";
import methodOverride from "method-override";
import { dirname } from "path";
import { fileURLToPath } from "url";
import { connectDatabase } from "./config/db.js";
import toiRoutes from "./routes/toi.routes.js";
import guestRoutes from "./routes/guest.routes.js";
import giftRoutes from "./routes/gift.routes.js";
import rsvpRoutes from "./routes/rsvp.routes.js";
import { formatDate, formatMoney, isPassed } from "./helpers/format.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

// Reads the .env file and puts its values into process.env.
dotenv.config();

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const port = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", __dirname + "/views");

// app.locals makes these helpers available in every EJS view.
app.locals.formatDate = formatDate;
app.locals.formatMoney = formatMoney;
app.locals.isPassed = isPassed;

app.use(express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));
// HTML forms can send only GET and POST. "?_method=PUT" in the form action
// turns the POST into PUT, so we can use router.put (the same for DELETE).
app.use(methodOverride("_method"));

app.get("/", (req, res) => {
  res.redirect("/tois");
});
app.use("/tois", toiRoutes);
app.use("/guests", guestRoutes);
app.use("/gifts", giftRoutes);
app.use("/rsvp", rsvpRoutes);

// These two must stay last: they run only when no route above answered.
app.use(notFound);
app.use(errorHandler);

app.listen(port, async () => {
  await connectDatabase();
  console.log(`Toi Planner is running on http://localhost:${port}`);
});
