const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');

router.post('/signup', authController.signup);
router.post('/signup-admin', authController.signupAdmin); // Add this line
router.post('/login', authController.login);
router.post('/logout', authController.logout);

module.exports = router;
