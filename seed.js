import mongoose from "mongoose";
import dotenv from "dotenv";
import { Toi } from "./models/Toi.js";

dotenv.config();

const tois = [
  { title: "Aruzhan & Daniyar wedding", type: "Wedding", date: "2026-12-26", hall: "Aq Saray Hall", host: "Nurlan Seitkali", budget: 9500000 },
  { title: "Alikhan's sundet toi", type: "Sundet toi", date: "2027-01-16", hall: "Tulpar Restaurant", host: "Yerlan Abenov", budget: 4200000 },
  { title: "Tusau kesu for little Ayaru", type: "Tusau kesu", date: "2026-12-20", hall: "Family house, Almaty", host: "Gulnara Bekova", budget: 600000 },
  { title: "Grandpa Serik's 70th anniversary", type: "Anniversary", date: "2027-02-06", hall: "Baiterek Banquet", host: "Aigul Serikkyzy", budget: 5800000 },
  { title: "Madina & Timur wedding", type: "Wedding", date: "2027-06-12", hall: "Royal Garden Hall", host: "Saule Omarova", budget: 12000000 },
  { title: "Kyz uzatu for Dana", type: "Other", date: "2027-05-22", hall: "Shanyrak Hall", host: "Bolat Zhunusov", budget: 3500000 },
  { title: "Aibek's sundet toi", type: "Sundet toi", date: "2027-03-20", hall: "Kokzhiek Cafe", host: "Marat Tleuov", budget: 2800000 },
  { title: "Mother Raushan's 60th anniversary", type: "Anniversary", date: "2027-04-10", hall: "Altyn Orda Restaurant", host: "Dinara Kairatova", budget: 4000000 },
  { title: "Tusau kesu for twins Ali and Aisha", type: "Tusau kesu", date: "2027-01-30", hall: "Dostar Cafe", host: "Aliya Nurgazy", budget: 900000 },
  { title: "Nursultan & Kamila wedding", type: "Wedding", date: "2027-08-14", hall: "Aq Saray Hall", host: "Zhanar Ismailova", budget: 10500000 },
  { title: "Uncle Askar's 50th anniversary", type: "Anniversary", date: "2026-11-21", hall: "Baiterek Banquet", host: "Askar Mukhanov", budget: 3200000 },
  { title: "Tusau kesu for Amina", type: "Tusau kesu", date: "2026-11-08", hall: "Family house, Astana", host: "Laura Amanova", budget: 450000 },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    // Start from an empty collection, so running the script twice does not make copies.
    await Toi.deleteMany({});
    const createdTois = await Toi.insertMany(tois);

    console.log(`Seeded ${createdTois.length} tois.`);
  } catch (error) {
    console.log("Seeding failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seed();
