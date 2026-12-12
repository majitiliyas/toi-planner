import express from "express";
import dotenv from "dotenv";
import { dirname } from "path";
import { fileURLToPath } from "url";
import { connectDatabase } from "./config/db.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

// Reads the .env file and puts its values into process.env.
dotenv.config();

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const port = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", __dirname + "/views");

app.use(express.static(__dirname + "/public"));

app.get("/", (req, res) => {
  res.redirect("/tois");
});

// These two must stay last: they run only when no route above answered.
app.use(notFound);
app.use(errorHandler);

app.listen(port, async () => {
  await connectDatabase();
  console.log(`Toi Planner is running on http://localhost:${port}`);
});
