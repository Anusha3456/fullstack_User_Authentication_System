

const express = require('express');
const router = express.Router(); // Creates a new Express router object

// Destructuring to import register, login, and protected (renamed to protectedRoute)
const { register, login, protected: protectedRoute } = require('../controllers/authcontroller');
const authmiddleware = require('../middleware/authmiddleware'); // Middleware to protect certain routes

// Defining routes for register, login, and protected route
router.post('/register', register); // POST request to /api/user/register calls the register controller function
router.post('/login', login); // POST request to /api/user/login calls the login controller function
router.get('/protected', authmiddleware, protectedRoute); // GET request to /protected applies the authmiddleware before calling protectedRoute

module.exports = router;
