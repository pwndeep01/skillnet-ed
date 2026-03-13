const express = require("express")
const courseController = require("../controllers/courseController.controller")
const authMiddleware = require("../middlewares/authMiddleware.middleware")
const isAdmin = require("../middlewares/isAdmin.middleware")

const router = express.Router()

router.post("/create", authMiddleware.authUser, isAdmin, courseController.createCourse)
router.get("/", courseController.getAllCourses)
router.get("/:id", courseController.getCourseById )
router.put("/:id", authMiddleware.authUser, isAdmin, courseController.updateCourse);
router.delete("/:id", authMiddleware.authUser, isAdmin, courseController.deleteCourse)

module.exports = router