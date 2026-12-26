require("dotenv").config({ path: "../.env" });
const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const geocodingClient = mbxGeocoding({ accessToken: process.env.MAP_TOKEN });

// const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
const dbUrl = process.env.ATLASDB_URL;

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(dbUrl);
}

const initDB = async () => {
  // await Listing.deleteMany({});

  initData.data = await Promise.all(
    initData.data.map(async (obj) => {
      let response = await geocodingClient
        .forwardGeocode({
          query: `${obj.location}, ${obj.country}`,
          limit: 1,
        })
        .send();

      return {
        ...obj,
        category: obj.category || "Trending",
        owner: "6b0825ac73dda005dac942b3",
        geometry: response.body.features[0]?.geometry || {
          type: "Point",
          coordinates: [77.209, 28.6139],
        },
      };
    }),
  );

  await Listing.insertMany(initData.data);
  console.log("data was initialized");
};

initDB();
