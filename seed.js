import mongoose from "mongoose";
import dotenv from "dotenv";
import { Toi } from "./models/Toi.js";
import { Guest } from "./models/Guest.js";
import { Gift } from "./models/Gift.js";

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

// Guests for some of the tois: index of the toi in the list above + guest data.
const guests = [
  { toi: 0, name: "Aigerim Nurlanovna", phone: "+77011234567", status: "coming", adults: 2, kids: 1, plusOne: "with husband Yerzhan and son", comment: "We are so happy for you!" },
  { toi: 0, name: "Bauyrzhan Ospanov", phone: "+77027654321", status: "coming", adults: 1, kids: 0, plusOne: "", comment: "" },
  { toi: 0, name: "Saltanat Kenzhebayeva", phone: "+77051112233", status: "declined", adults: 1, kids: 0, plusOne: "", comment: "Sorry, I will be on a business trip in Astana" },
  { toi: 0, name: "Yerlan Mukhamedov", phone: "+77079998877", status: "coming", adults: 2, kids: 2, plusOne: "with wife Asel and two daughters", comment: "" },
  { toi: 0, name: "Dariga Akhmetova", phone: "+77013334455", status: "invited", adults: 1, kids: 0, plusOne: "", comment: "" },
  { toi: 0, name: "Kanat Sadykov", phone: "+77015556677", status: "coming", adults: 3, kids: 0, plusOne: "with parents", comment: "Mother will bring baursaks" },
  { toi: 0, name: "Zhanna Abilova", phone: "+77017778899", status: "declined", adults: 1, kids: 0, plusOne: "", comment: "Grandmother is ill, we have to stay with her" },
  { toi: 0, name: "Olzhas Tokhtarov", phone: "+77021230987", status: "invited", adults: 1, kids: 0, plusOne: "", comment: "" },
  { toi: 0, name: "Meruert Zhaksylykova", phone: "+77751239876", status: "coming", adults: 1, kids: 1, plusOne: "with daughter", comment: "" },
  { toi: 0, name: "Timur Bekzhanov", phone: "+77478887766", status: "invited", adults: 1, kids: 0, plusOne: "", comment: "" },
  { toi: 1, name: "Askar Nurgaliyev", phone: "+77012223344", status: "coming", adults: 2, kids: 3, plusOne: "with family", comment: "" },
  { toi: 1, name: "Gulmira Sarsenova", phone: "+77016665544", status: "coming", adults: 1, kids: 0, plusOne: "", comment: "" },
  { toi: 1, name: "Nurbol Tursynbekov", phone: "+77025554433", status: "invited", adults: 1, kids: 0, plusOne: "", comment: "" },
  { toi: 1, name: "Assel Kairatkyzy", phone: "+77013216549", status: "declined", adults: 1, kids: 0, plusOne: "", comment: "Exams at university that week" },
  { toi: 1, name: "Rustem Iskakov", phone: "+77779871234", status: "coming", adults: 2, kids: 1, plusOne: "with wife and son", comment: "" },
  { toi: 2, name: "Aunt Roza", phone: "+77014445566", status: "coming", adults: 1, kids: 0, plusOne: "", comment: "I will bring the ala zhip (motley rope)" },
  { toi: 2, name: "Nurlan Bekov", phone: "+77018889900", status: "coming", adults: 2, kids: 2, plusOne: "with family", comment: "" },
  { toi: 2, name: "Dina Saparova", phone: "+77052221100", status: "invited", adults: 1, kids: 0, plusOne: "", comment: "" },
  { toi: 2, name: "Ainur Zhumabekova", phone: "+77011119988", status: "coming", adults: 1, kids: 1, plusOne: "with son Nurali", comment: "" },
  { toi: 3, name: "Serik Akhmetov Jr.", phone: "+77013332211", status: "coming", adults: 2, kids: 0, plusOne: "with wife", comment: "" },
  { toi: 3, name: "Bakhyt Omarov", phone: "+77024446688", status: "coming", adults: 1, kids: 0, plusOne: "", comment: "Will say a toast for Serik aga" },
  { toi: 3, name: "Lyazzat Seitova", phone: "+77056667788", status: "invited", adults: 1, kids: 0, plusOne: "", comment: "" },
  { toi: 3, name: "Murat Kassymov", phone: "+77075553311", status: "declined", adults: 1, kids: 0, plusOne: "", comment: "Living in Germany now, sending congratulations" },
  { toi: 10, name: "Kairat Mukhanov", phone: "+77019990011", status: "coming", adults: 2, kids: 0, plusOne: "with wife", comment: "" },
  { toi: 3, name: "Akmaral Tulegenova", phone: "+77012345678", status: "coming", adults: 2, kids: 2, plusOne: "with family", comment: "" },
];

// "guest" is the position of the guest in the list above.
const gifts = [
  { guest: 0, item: "Silver tea set", value: 85000 },
  { guest: 1, item: "Money in an envelope", value: 50000 },
  { guest: 3, item: "Handmade tekemet carpet", value: 250000 },
  { guest: 5, item: "Dombra for the groom", value: 120000 },
  { guest: 8, item: "Bed linen set", value: 40000 },
  { guest: 10, item: "Gold ring for Alikhan", value: 150000 },
  { guest: 14, item: "Kids bicycle", value: 70000 },
  { guest: 15, item: "Ala zhip and white ribbon", value: 5000 },
  { guest: 16, item: "Baby clothes set", value: 35000 },
  { guest: 19, item: "Chapan (traditional robe)", value: 180000 },
  { guest: 20, item: "Money in an envelope", value: 100000 },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    // Start from empty collections, so running the script twice does not make copies.
    await Gift.deleteMany({});
    await Guest.deleteMany({});
    await Toi.deleteMany({});
    const createdTois = await Toi.insertMany(tois);

    // In the list above "toi" is the position in the tois array; here it becomes the real _id.
    guests.forEach((guest) => {
      guest.toi = createdTois[guest.toi]._id;
    });
    // create() fills the default "code" of every guest.
    const createdGuests = await Guest.create(guests);

    // The same for gifts: the position becomes the real guest, and the toi comes from this guest.
    gifts.forEach((gift) => {
      const guest = createdGuests[gift.guest];
      gift.guest = guest._id;
      gift.toi = guest.toi;
    });
    const createdGifts = await Gift.insertMany(gifts);

    console.log(`Seeded ${createdTois.length} tois, ${createdGuests.length} guests and ${createdGifts.length} gifts.`);
  } catch (error) {
    console.log("Seeding failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seed();
