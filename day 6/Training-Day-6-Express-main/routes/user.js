const express = require("express");
const router = express.Router();
const { createUser, getUsers, loginUser } = require("../controller/userController");

router.post("/", createUser);
router.get("/", getUsers);
router.post("/login", loginUser);

module.exports = router;
