
const User = require('../model/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// 1. Generate JWT Token
const generateToken = (user) => {
    return jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
    );
};

// 2. Register a new user
const registerUser = async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            role,
            age,
            gender,
            profilePicture,
            phoneNumber,
            address
        } = req.body;

        // Check required fields
        if (
            !name || !email || !password || !role ||
            !age || !gender || !phoneNumber || !address
        ) {
            return res.status(400).json({
                message: 'Please provide all required fields'
            });
        }

        // Check if user already exists
        const userExists = await User.findOne({ email });

        if (userExists) {
            return res.status(400).json({
                message: 'User already exists'
            });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create new user
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role,
            age,
            gender,
            profilePicture,
            phoneNumber,
            address
        });

        // Generate JWT token
        const token = generateToken(user);

        return res.status(201).json({
            message: 'User registered successfully',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error('Register Error:', error);

        return res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

// 3. Login user
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check required fields
        if (!email || !password) {
            return res.status(400).json({
                message: 'Please provide email and password'
            });
        }

        // Find user
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: 'Invalid credentials'
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: 'Invalid credentials'
            });
        }

        // Generate token
        const token = generateToken(user);

        return res.status(200).json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error('Login Error:', error);

        return res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

// 4. Logout user
const logoutUser = (req, res) => {
    return res.status(200).json({
        message: 'Logout successful'
    });
};

// Export functions
module.exports = {
    registerUser,
    loginUser,
    logoutUser
};
