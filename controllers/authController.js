const service = require('../services/authService');

const signUp = async (req, res, next) => {
    const { name, email, phone, password } = req.body;
    try {
        const result = await service.createUser({ name, email, phone, password });
        //return token and name        
        res.status(201).json({ message: "User created successfully", user: result });
    } catch (error) {
        next(error);
    }
};

module.exports = { signUp };