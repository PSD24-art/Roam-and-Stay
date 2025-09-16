const express = require("express");
const app = express();
const path = require("path");
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");
app.set("views", path.join(__dirname, "views"));
const mongoose = require("mongoose");
const methodOverride = require("method-override");
app.use(methodOverride("_method"));
const ExpressError = require("./utils/ExpressError");
const listingRouter = require("./routes/listings.js");
const reviewsRouter = require("./routes/reviews.js");
const userRouter = require("./routes/user.js");
const sessions = require("express-session");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(flash());

const sessionOptions = {
  secret: "mysecret",
  resave: false,
  saveUninitialized: true,
  cookie: {
    expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
  },
};
//Passport middlewraes
app.use(
  sessions({
    resave: false,
    saveUninitialized: true,
    secret: "HellowWorld",
  })
);
app.use(passport.initialize());
app.use(passport.session());
app.use(sessions(sessionOptions));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
passport.use(new LocalStrategy(User.authenticate()));

//flash
app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  next();
});
//DB connect Fn
main()
  .then((res) => console.log("connected to DB"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/roamAndStay");
}

app.get("/", (req, res) => {
  res.send("Root is working");
});

// User router
app.use("/user", userRouter);

//Listings Route

app.use("/listings", listingRouter);

//reviews

app.use("/listings", reviewsRouter);
// ALL Error \\

app.use((req, res, next) => {
  next(new ExpressError(404, "Page not Found"));
});

app.use((err, req, res, next) => {
  const { status = 500, message = "Something went wrong" } = err;
  res.status(status).send(message);
});
const PORT = 4300;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
