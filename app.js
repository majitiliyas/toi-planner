import express from "express";
import dotenv from "dotenv";
import { connectDatabase } from "./config/db.js";

// Reads the .env file and puts its values into process.env.
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Toi Planner");
});

app.listen(port, async () => {
  await connectDatabase();
  console.log(`Toi Planner is running on http://localhost:${port}`);
});
