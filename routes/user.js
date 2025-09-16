const express = require("express");
const User = require("../models/user");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const router = express.Router();

router.get("/signup", (req, res) => {
  res.render("userForm.ejs");
});

router.post(
  "/signup",
  wrapAsync(async (req, res) => {
    try {
      const { username, email, password } = req.body;
      const newUser = new User({ email, username });
      const registeredUser = await User.register(newUser, password);
      console.log(registeredUser);
      req.flash("success", "Welcome to Raom and Stay");
      res.redirect("/listings");
    } catch (e) {
      console.log(e);
      res.redirect("/user/signup");
    }
  })
);

router.get("/login", (req, res) => {
  res.render("loginForm.ejs");
});

router.post(
  "/login",
  passport.authenticate("local", {
    failureRedirect: "/user/login",
    failureFlash: true,
  }),
  async (req, res) => {
    res.redirect("/listings");
  }
);
module.exports = router;
