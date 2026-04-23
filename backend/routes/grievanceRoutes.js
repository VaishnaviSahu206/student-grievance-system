const express = require("express");
const router = express.Router();

const {
  addGrievance,
  getGrievances,
  getGrievanceById,
  updateGrievance,
  deleteGrievance,
  searchGrievance
} = require("../controllers/grievanceController");

const authMiddleware = require("../middleware/authMiddleware");

// protected routes
router.post("/", authMiddleware, addGrievance);
router.get("/", authMiddleware, getGrievances);
router.get("/search", authMiddleware, searchGrievance);
router.get("/:id", authMiddleware, getGrievanceById);
router.put("/:id", authMiddleware, updateGrievance);
router.delete("/:id", authMiddleware, deleteGrievance);

module.exports = router;