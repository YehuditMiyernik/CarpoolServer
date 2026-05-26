const validator = require('validator');
const User = require('../models/User');
const jwt = require("jsonwebtoken");

const createUser = async (userData) => {
    // בדיקת סיסמה
    if (!validator.isStrongPassword(userData.password, { minUppercase: 0, minSymbols: 0 })) {
        console.log('Password is not strong enough');
    }

    // const hashedPwd = await bcrypt.hash(userData.password, 10)
    const userObj = { name: userData.name, email: userData.email, phone: userData.phone, password: userData.password }
    const user = await User.create(userObj)

    if(!user)
        throw new AppError("Server failed to create user", 500);

    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "1h" });
    return { user: { ...user.toObject(), password: undefined }, token };    return user;

};

module.exports = { createUser };