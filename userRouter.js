const express = require('express');
const { loginForm, login, dashboard, logout, registerForm, register } = require('../Controller/userController');

const router = express.Router()


router.get("/",registerForm)
router.post("/register",register)

router.get("/login",loginForm)
router.post("/login",login)

router.get("/dashboard",dashboard)
router.delete("/logout",logout)

module.exports = router