const userModel = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const tokenBlacklistModel = require('../models/blacklist.model');

/**
 * @name registerUserController
 * @description registeer a user name, expects username, email and password in the request body
 * @access Public 
 */

async function registerUserController(req, res) {
      
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({ message: 'Username, email and password are required' });
    }

    const isUserAlreadyExists = await userModel.findOne({ $or: [{ username }, { email }] });
    if (isUserAlreadyExists) {
        return res.status(400).json({ message: 'Username or email already exists' });
    }

    // Hash the password
    const hash = await bcrypt.hash(password, 10);

    // Create a new user
    const user =await userModel.create({
        username,
        email,
        password: hash
    });
    
    const token = jwt.sign(
        { id: user._id ,username: user.username },
         process.env.JWT_SECRET, 
         { expiresIn: '1d' }
        );

    res.cookie('token', token )
    
    res.status(201).json({ 
        message: 'User registered successfully', 
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
     });

    // Save the user to the database
    await user.save();

    
}

/**
 * @name loginUserController
 * @description login a user, expects email and password in the request body
 * @access Public 
 */
async function loginUserController(req, res) {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: ' Invalid email or password' });
    }

    const user = await userModel.findOne({ email });

    if (!user) {
        return res.status(400).json({ 
            message: 'Invalid email or password'
         });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        return res.status(400).json({ 
            message: 'Invalid email or password' 
        });
    }

    const token = jwt.sign(
        { id: user._id ,username: user.username },
         process.env.JWT_SECRET, 
         { expiresIn: '1d' }
        );

    res.cookie('token', token )
    
    res.status(200).json({ 
        message: 'User logged in successfully', 
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
     });
}


/**
 * @name logoutUserController
 * @description clear token from user cookies and add the token to the blacklist
 * @access Public   
 */
async function logoutUserController(req, res) {
    const token = req.cookies.token;

    if (token) {
        await tokenBlacklistModel.create({ token });
    }

    res.clearCookie('token');
    res.status(200).json({
         message: 'User logged out successfully'
 });
}

/**
 * @name getMeController
 * @description Get the current logged-in user's information, expects token in the request
 * @access Private
 */
async function getMeController(req, res) {
    const userId = req.user.id;

    const user = await userModel.findById(userId);

    if (!user) {
        return res.status(404).json({
             message: 'User not found' 
      });
    }

    res.status(200).json({ 
        message: 'User information retrieved successfully',
        user:{
            id: user._id,
            username: user.username,
            email: user.email
        }
     });
}

module.exports = {
    registerUserController,
    loginUserController,
    logoutUserController,
    getMeController
}