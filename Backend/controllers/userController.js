import User from "../models/User.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import Car from '../models/Car.js'


// Generate JWT Token
const generateToken = (userId)=>{
    // Sign an object payload with a short expiry
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' })
}


// Register User
export const registerUser = async (req, res)=>{
    try {
        const {name, email, password} = req.body

        // Basic validation: all fields required and password must be at least 8 chars
        if(!name || !email || !password || password.length < 8){
            return res.json({success: false, message: 'Please provide name, email and a password with at least 8 characters'})
        }

        const userExists = await User.findOne({email})
        if(userExists){
            return res.json({success: false, message: 'User already exists'})
        }

        const hashedpassword = await bcrypt.hash(password, 10)
        const user = await User.create({name, email, password: hashedpassword})
        const token = generateToken(user._id.toString())
        res.json({success: true, token})
    } catch (error) {
        console.log(error.message)
        res.json({success: false, message: error.message})
    }
}


// Login User
export const loginUser = async (req, res)=>{
    try {
        const {email, password} = req.body
        const user = await User.findOne({email})
        if(!user){
            return res.json({success: false, message: 'User not found'})
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.json({success: false, message: 'Invalid Credentials'})
        }
        const token = generateToken(user._id.toString())
        res.json({success: true, token})
    } catch (error) {
        console.log(error.message)
        res.json({success: false, message: error.message})
    }
}

// Get User data using Token (JWT)
export const getUserData = async (req, res) =>{
    try {
        const {user} = req;
        res.json({success: true, user})
    } catch (error) {
        console.log(error.message)
        res.json({success: false, message: error.message})
    }
}

// Get All Cars for the Frontend
export const getCars = async (req, res) =>{
    try {
        const cars = await Car.find({isAvailable: true});
        res.json({success: true, cars})
    } catch (error) {
        console.log(error.message)
        res.json({success: false, message: error.message})
    }
}