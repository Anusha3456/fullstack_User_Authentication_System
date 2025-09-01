const User = require('../models/User')//Loads the User model (usually a Mongoose model for MongoDB) to create and query user records.
const bcrypt = require('bcrypt')//Library to hash passwords and compare plaintext passwords with hashes.
const jwt = require('jsonwebtoken')//Library to create and verify JSON Web Tokens (JWTs).

//Registering a new user
exports.register = async (req, res) => {
    const { username, email, password } = req.body //reads the data
    try {
        const hashedPassword = await bcrypt.hash(password, 10) //Hashes the plaintext password with bcrypt.hash(password, 10).
        const user = await User.create({ username, email, password: hashedPassword }) //saves the hashed password not the plain text
        res.status(201).json({ message: 'User created successfully' })
    }
    catch (error) {
        console.log(error)
        res.status(500).json(
            {
                success: false,
                message: 'Error registering user'
            })
    }
}

//login details
exports.login = async (req, res) => {
    const { email, password } = req.body
    try {
        const user = await User.findOne({ email })//Looks up the user by email: 
        if (!user) {
            return res.status(401).json(
                {
                    success: false,
                    message: 'Invalid credentials'
                })
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(401).json(
                {
                    success: false,
                    message: 'Invalid credentials'
                })
        }
        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' })
        res.status(200).json(
            {
                success: true,
                message: 'Login successful',
                token: token
            })
    }
    catch (error) {
        res.status(500).json({ message: 'Error logging in' })
    }
}

//Returns JSON This assumes a middleware ran earlier to verify the JWT, attach the user (or user id) to req.user, and allow access.
exports.protected = async (req, res) => {
    res.status(200).json({ success: true, message: 'Protected route accessed successfully', user: req.user })
}

