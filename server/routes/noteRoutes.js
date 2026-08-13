const express = require("express");
const router = express.Router();
const controller = require("../controllers/noteControllers");
const asyncHandler = require("../middleware/asyncHandler");
const validateNote = require("../middleware/validateNote");
const authMiddleware = require("../middleware/authMiddleware");
console.log("authMiddleware:", typeof authMiddleware);
console.log("asyncHandler:", typeof asyncHandler);
console.log("getNotes:", typeof controller.getNotes);
console.log("getNote:", typeof controller.getNote);
router.get(
    "/notes",
    authMiddleware,
    asyncHandler(controller.getNotes)
);
router.get(
    "/notes/:id",
    authMiddleware,
    asyncHandler(controller.getNote)
);
router.post(
    "/notes",
    authMiddleware,
    validateNote,
    asyncHandler(controller.createNote)
);
router.put(
    "/notes/:id",
    authMiddleware,
    validateNote,
    asyncHandler(controller.updateNote)
);
router.delete(
    "/notes/:id",
    authMiddleware,
    asyncHandler(controller.deleteNote)
);
module.exports = router;

