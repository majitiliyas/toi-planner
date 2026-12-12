import mongoose from "mongoose";

export async function connectDatabase() {
  try {
    // Without this option the user waits 30 seconds for the error page when MongoDB is down.
    await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 });
    console.log("Connected to Database");
  } catch (error) {
    console.log("Error occured while connecting to DB:", error.message);
    console.log("Check that MongoDB is running and MONGO_URI in .env is correct.");
  }
}
