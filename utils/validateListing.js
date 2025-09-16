const { listingSchema } = require("../schema");

module.exports.validateListing = (req, res, next) => {
  let { error } = listingSchema.validate(req.body);
  console.log(error);
  if (error) {
    throw new ExpressErr(400, "Database validation Failed");
  } else {
    next();
  }
};
