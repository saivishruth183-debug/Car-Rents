<<<<<<< HEAD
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
=======
import { log } from "console";
import { generateToken } from "../lib/utils.js";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import cloudinary from "../lib/cloudinary.js";


// Signup a new user
    export const signup = async (req, res)=>{
        const { fullName, email, password, bio } = req.body;
        try {
            if (!fullName || !email || !password || !bio){
                return res.json({success: false, message: "Missing Details"})
            }
            const user = await User.findOne({email});

            if(user){
                return res.json({success: false, message: "Account already exists"})
            }
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            const newUser = await User.create({
                fullName, email, password: hashedPassword, bio
            });

            const token = generateToken(newUser._id)

            res.json({success: true, userData: newUser, token, message: "Account created successfully"})
        } catch (error) {
            console.log(error.message);
            res.json({success: false, message: error.message})
        }
    }

// Controller to login a user
export const login = async (req, res)=>{
    const { fullName, email, password, bio } = req.body;
    try {
        const { email, password } = req.body;
        const userData = await User.findOne({email});

        const isPasswordCorrect = await bcrypt.compare(password, userData.password);

        if (!isPasswordCorrect){
            return res.json({success: false, message: "Invalid credentials"});
        }

        const token = generateToken(userData._id)

        res.json({success: true, userData, token, message: "Login successfully"})
    } catch (error) {
        console.log(error.message);
>>>>>>> d39d8112d19128a4eaf4eec5f34480c470b880ef
        res.json({success: false, message: error.message})
    }
}

<<<<<<< HEAD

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
=======
// Controller to check if user is authenticated
export const checkAuth = async (req, res)=>{
    res.json({success: true, user: req.user});
}

// Controller to update user profile details
export const updateProfile = async (req, res)=>{
    
    try {
        const { profilePic, bio, fullName } = req.body;

        const userId = req.user._id;
        let updatedUser;

        if (!profilePic){
            updatedUser = await User.findByIdAndUpdate(userId, {bio, fullName},{new: true});
        } else{
            const upload = await cloudinary.uploader.upload(profilePic);

            updatedUser = await User.findByIdAndUpdate(userId, {profilePic: upload.secure_url, bio, fullName}, {new: true});
        }
        res.json({success: true, user: updatedUser})
    } catch (error) {
        console.log(error.message);
>>>>>>> d39d8112d19128a4eaf4eec5f34480c470b880ef
        res.json({success: false, message: error.message})
    }
}