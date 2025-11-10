<<<<<<< HEAD
import jwt from 'jsonwebtoken'
import User from '../models/User.js'


export const protect = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization || req.headers.Authorization;
        if (!authHeader) {
            return res.json({ success: false, message: 'Not authorized' });
        }

        // Support both "Bearer <token>" and raw token
        const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : authHeader;

        if (!token) {
            return res.json({ success: false, message: 'Not authorized' });
        }

        // Verify token and extract payload
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (!decoded || !decoded.id) {
            return res.json({ success: false, message: 'Not authorized' });
        }

        req.user = await User.findById(decoded.id).select('-password');
        if (!req.user) {
            return res.json({ success: false, message: 'Not authorized' });
        }

        next();
    } catch (error) {
        console.log('Auth middleware error:', error.message)
        return res.json({ success: false, message: 'Not authorized' });
    }
}
=======
import jwt from "jsonwebtoken"
import User from "../models/User.js";


// Middleware to protect routes
export const protectRoute = async (req, res, next)=>{
    try {
        const token = req.headers.token;
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const user = await User.findById(decoded.userId).select("-password");
        if(!user) return res.json({ success: false, message: "User not found"});
        req.user = user;
        next();
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message})
    }
}
>>>>>>> d39d8112d19128a4eaf4eec5f34480c470b880ef
