const mongoose = require("mongoose");
const review = require("./review");

const listingSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,

  image: {
    filename: String,
    url: {
      type: String,
      set: (v) =>
        v === " "
          ? "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aG9tZXxlbnwwfHwwfHx8MA%3D%3D"
          : v,
    },
  },
  review: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Review",
    },
  ],
  price: Number,
  location: String,
  country: String,
});
const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;

listingSchema.post("findOneAndDelete", async (listing) => {
  if (listing) {
    console.log(listing);
    await review.deleteMany({ _id: { $in: listing.review } });
  }
});
