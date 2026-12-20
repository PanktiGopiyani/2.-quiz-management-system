
const express = require("express");
const router = express.Router();

const { getMyResults } = require("../controllers/resultController");
const protect = require("../middleware/authMiddleware");

// GET RESULTS FOR LOGGED-IN USER
router.get("/", protect, getMyResults);

module.exports = router;
