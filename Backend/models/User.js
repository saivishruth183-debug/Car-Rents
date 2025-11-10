import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
<<<<<<< HEAD
    name: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    password: {type: String, required: true},
    role: {type: String, enum: ["owner", "user"], default: 'user'},
    image: {type: String, default: ''},
},{timestamps: true})

const User = mongoose.model('User', userSchema)

export default User
=======
    email: {type: String, required: true, unique: true},
    fullName: {type: String, required: true},
    password: {type: String, required: true, minlength: 6},
    profilePic: {type: String, default: ""},
    bio: {type: String},
}, {timestamps: true});

const User = mongoose.model("User", userSchema);

export default User;
>>>>>>> d39d8112d19128a4eaf4eec5f34480c470b880ef
