const router = require("express").Router();
const User = require("../models/User");

router.post("/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  res.json({ user, token: "dummy-token" });
});

module.exports = router;