
const express = require("express");
const router = express.Router();
const controller = require("../controllers/authControllers");
const asyncHandler = require("../middleware/asyncHandler");
router.post("/register",asyncHandler(controller.register));
router.post("/login",asyncHandler(controller.login));
module.exports = router;