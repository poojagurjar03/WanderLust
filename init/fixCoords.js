require("dotenv").config({ path: "../.env" });
const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const geocodingClient = mbxGeocoding({ accessToken: process.env.MAP_TOKEN });

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

async function addMissingCoordinates() {
  await mongoose.connect(MONGO_URL);
  console.log("Connected to DB");

  const listings = await Listing.find({
    $or: [
      { "geometry.coordinates": { $exists: false } },
      { "geometry.coordinates": { $size: 0 } },
    ],
  });

  console.log(`Found ${listings.length} listings without coordinates`);

  for (let listing of listings) {
    let response = await geocodingClient
      .forwardGeocode({
        query: `${listing.location}, ${listing.country}`,
        limit: 1,
      })
      .send();

    if (response.body.features.length > 0) {
      listing.geometry = response.body.features[0].geometry;
      await listing.save();
      console.log(
        `Updated: ${listing.title} -> ${listing.geometry.coordinates}`,
      );
    }
  }

  mongoose.connection.close();
}

addMissingCoordinates();
