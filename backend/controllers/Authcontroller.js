const User = require('../models/User');
const bcryptjs= require('bcryptjs');
const jwt = require('jsonwebtoken');

const generateToken = (user) => {
    return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
        expiresIn: '1d',
    });
}

exports.Register = async (req, res) => {
    try {
        const{name, email, password, phone} = req.body;
        if(!name || !email || !password || !phone){
            return res.json({
                message: "Please fill all the fields",
                status: false,
            });
        }
        
        const isExsitUser= await User.findOne({ email: email });

        if(isExsitUser){
            return res.json({
                message: "User already exist",
                status: false,
            });
        }

        const haspassword = await bcryptjs.hash(password,10);

        const user = await User.create({
            name:name,
            email:email,
            password:haspassword,
            phone:phone,
        });

        return res.json({
            message: " Let's Register ",
            user: user,
            status: true,
        });
    } catch (err){
        return res.json({
            message: "Register failed",
            error: err.message,
            status: false,
        })
    }
};
exports.Login = async (req, res) => {
    try {

        const {email, password} = req.body;

        if(!email || !password){
            return res.json({
                message: "Please fill all the fields",
                status: false,
            });
        }

        
        const isExsit = await User.findOne({ email});

        if (!isExsit){
            return res.json({
                message: "User not found, please register",
                status: false,
            });
        }

        const isMatch = await bcryptjs.compare(password, isExsit.password); 

        if (!isMatch){
            return res.json({
                message: "Invalid credentials",
                status: false,
            });
        }
  
        return res.json({
        message: " Let's Login ",
        token: generateToken(isExsit),
        status: true,
        });
    } catch (err){
        return res.json({
            message: "Login failed",
            error: err.message,
            status: false,
        })
    }
};