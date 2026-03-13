const express = require("express")
const authMiddleware = require("../middlewares/authMiddleware.middleware")
const enrollController = require("../controllers/enrollController.controller")

const router = express.Router()

router.post("/", authMiddleware.authUser, enrollController.enrollCourse)
router.get("/enrolled", authMiddleware.authUser, enrollController.getEnrolledCourses)
router.get("/:id", authMiddleware.authUser, enrollController.checkEnrollment)

module.exports = router