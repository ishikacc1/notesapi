const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user")
async function register(req,res) {
    const { name, email, password} = req.body;
    if (!name || !email || !password){
        return res.status(400).json({
            message: "all fields required"
        });
    }
    const existingUser = await User.findOne({email});
    if (existingUser){
        return res.status(409).json({
            message: "exists"
        });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
        name,
        email,
        password: hashedPassword
    });
    res.status(201).json({
        message: "user registered",
        userId: user._id
    });
}

async function login(req,res) {
    const { email,password} = req.body;
    const user = await User.findOne({email});
    if (!user){
        return res.status(401).json({
            message: "invalid email or password"
        });
    }
    const passwordMatch = await bcrypt.compare(
        password,
        user.password
    );
    if (!passwordMatch){
        return res.status(401).json({
            message: "invalid email or password"
        });
    }
    const token = jwt.sign(
        {
            userId: user._id
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1d"
        }
    );
    res.json({
        message: "login",
        token
    })
}

module.exports = {
    register,
    login
};