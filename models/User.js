const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'First name is required'],
        trim: true,
        minlength: 2,
        maxlength: 50
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
    },
    phone: {
        type: String,
        match: [/^(\+972|0)([23489]\d{7}|5\d{8})$/, 'Phone number is not valid']
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: 6,
        select: false
    },
    userName:{
        thype: String,
        required: [true, 'User name is required'],
        minlength: 6,
        maxlength: 12
    }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);