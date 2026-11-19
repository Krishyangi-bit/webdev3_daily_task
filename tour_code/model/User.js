const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        minlength: [3, 'Name must be at least 3 characters long'],
        maxlength: [50, 'Name must be at most 50 characters long']
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: [true, 'Email must be unique']
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [6, 'Password must be at least 6 characters long']
    },
    role: {
        type: String,
        enum: ['user','admin', 'superadmin'],
        default: 'user'
    },
    createdAt:{
        type:Date,
        default:Date.now
     },
    // updatedAt:{
    //     type:Date,
    //     default:Date.now
    // },
    age:{
        type:Number,
        min:[0,'Age must be a positive number']
    },
    gender:{
        type: String,
        enum:['male','female','other']
    },
    profilePicture:{
        type:String
    },
    phoneNumber:{
        type:String
    },
    address:{
        type:String
    }
    
})

module.exports = mongoose.model('User', userSchema);