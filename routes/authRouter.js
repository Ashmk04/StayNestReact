const express = require("express");

const controller = require('../controllers/authController')

const authRouter = express.Router()

authRouter.post("/login", controller.postlogin)
authRouter.post("/logout", controller.postlogout)
authRouter.post("/signup", controller.postsignUp)

module.exports = authRouter