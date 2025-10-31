import mongoose, { connect } from "mongoose";

const connectDB = async ()=>{
    try {
        mongoose.connection.on('connected', ()=> console.log("Database Connected"));
        // Ensure we don't accidentally create double slashes when appending the DB name.
        // If MONGODB_URI already contains a database name, use it as-is.
        const raw = process.env.MONGODB_URI || '';
        // If the URI already has a path (after host), assume it includes the DB name and use it directly.
        const hasDbInUri = /\/[^/]+/.test(raw.replace('mongodb://', ''));
        const uri = hasDbInUri ? raw : raw.replace(/\/+$/, '') + '/car-rental';
        await mongoose.connect(uri)
    } catch (error) {
        console.log(error.message);
    }
}


export default connectDB;