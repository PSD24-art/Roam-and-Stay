const mongoose = require("mongoose");

const Listing = require("../models/listing");
const data = require("./data");
main()
  .then((res) => console.log("connected to DB"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/roamAndStay");
  c;
}

async function init() {
  await Listing.deleteMany({});
  await Listing.insertMany(data);
  console.log("Data inseretd succesfully");
}

init();
