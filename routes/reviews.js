const express = require("express");
const Listing = require("../models/listing");
const ExpressError = require("../utils/ExpressError");
const Review = require("../models/review");
const wrapAsync = require("../utils/wrapAsync");
const { reviewSchema } = require("../schema");
const router = express.Router();

const validateReview = (req, res, next) => {
  let { error } = reviewSchema.validate(req.body);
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

router.post(
  "/:id/reviews",
  validateReview,
  wrapAsync(async (req, res) => {
    let listing = await Listing.findById(req.params.id);

    let newReview = new Review(req.body.review);
    console.log(newReview);
    listing.review.push(newReview);
    await newReview.save();
    await listing.save();
    res.redirect(`/listings/${req.params.id}`);
  })
);

//delete review route

router.delete(
  "/:id/reviews/:reviewId",
  wrapAsync(async (req, res) => {
    let { id, reviewId } = req.params;
    console.log(req.path);

    await Listing.findByIdAndUpdate(id, { $pull: { review: reviewId } });
    await Review.findByIdAndDelete(reviewId);

    res.redirect(`/listings/${id}`);
  })
);

module.exports = router;
