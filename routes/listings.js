const express = require("express");
const { listingSchema } = require("../schema");
const Listing = require("../models/listing");
const wrapAsync = require("../utils/wrapAsync");
const ExpressError = require("../utils/ExpressError");
const router = express.Router();

const validateListing = (req, res, next) => {
  let { error } = listingSchema.validate(req.body.listing);
  if (error) {
    let eror = new ExpressError(
      400,
      error.details.map((el) => el.message).join(",")
    );
    throw eror;
  } else {
    next();
  }
};

router.get(
  "/",
  wrapAsync(async (req, res) => {
    const allListings = await Listing.find({});
    res.render("./index.ejs", { allListings });
  })
);
const PORT = 4230;

//New Route
router.get("/new", (req, res) => {
  res.render("./new.ejs");
});

//Edit Route

router.get(
  "/:id/edit",
  wrapAsync(async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("./edit.ejs", { listing });
  })
);

router.put(
  "/:id",
  validateListing,
  wrapAsync(async (req, res) => {
    const { id } = req.params;
    if (!req.body.listing) {
      throw new ExpressError(400, "Invalid Data");
    }
    const updatedListing = await Listing.findByIdAndUpdate(
      id,
      { ...req.body.listing },
      { new: true, runValidators: true }
    );
    console.log("UPDATED:", updatedListing);
    res.redirect(`/listings/${id}`);
  })
);

//Delete Route
router.delete(
  "/:id",
  wrapAsync(async (req, res) => {
    const { id } = req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listings");
  })
);

//Show ROute
router.get(
  "/:id",
  wrapAsync(async (req, res) => {
    let { id } = req.params;
    console.log(id);
    const listing = await Listing.findById(id).populate("review");
    res.render("./show.ejs", { listing });
  })
);

//Create Route
router.post(
  "/",
  validateListing,
  wrapAsync(async (req, res) => {
    console.log("FORM DATA:", req.body);
    const newListing = new Listing(req.body.listing);
    console.log(newListing);
    await newListing.save();
    req.flash("success", "Listing added successfuly");
    res.redirect("/listings");
  })
);

module.exports = router;
