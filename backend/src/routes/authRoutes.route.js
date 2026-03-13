const express = require('express')
const authMiddleware = require("../middlewares/authMiddleware.middleware")
const authController = require("../controllers/authController.controller")

const router = express.Router()

router.post("/register", authController.registerUser)
router.post("/login", authController.loginUser)
router.get("/logout", authController.logoutUser)
router.get('/get-me', authMiddleware.authUser ,authController.getMe)


module.exports = router