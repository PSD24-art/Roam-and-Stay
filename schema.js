const Joi = require("joi");

module.exports.listingSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().required(),

  location: Joi.string().required(),
  country: Joi.string().required(),

  price: Joi.number().allow("", null).min(0),
});

module.exports.reviewSchema = Joi.object({
  review: Joi.object({
    rating: Joi.number().min(1),
    comment: Joi.string(),
  }).required(),
});
