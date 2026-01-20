// const router = require("express").Router();
// const controller = require("./auth.controller");

// router.post("/login", controller.login);


// module.exports = router;

const router = require("express").Router();
const bcrypt = require("bcryptjs");
const AuthUser = require("./auth.model");

// ⚠️ TEMP ROUTE — REMOVE AFTER USE
// router.post("/create-admin", async (req, res) => {
//   const hashedPassword = await bcrypt.hash("Admin@123", 10);

//   const admin = await AuthUser.create({
//     email: "admin@college.edu",
//     password: hashedPassword,
//     role: "admin"
//   });

//   res.json(admin);
// });

// NORMAL LOGIN
router.post("/login", require("./auth.controller").login);

module.exports = router;
