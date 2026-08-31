const catchAsync = require('../utils/catchAsync')
const User = require('./../models/userModel')
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.signup = catchAsync(async (req, res, next) => {
    const newUser = await User.create({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password,
        passwordConfirm: req.body.passwordConfirm
    });

    const token=jwt.sign({id:newUser._id},process.env.JWT_SECRET,{expiresIn: process.env.JWT_EXPIRES_IN});
    res.status(200).json({
        status: 'success',
        data: {
            user: newUser,
            token: token
        }
    })
})
exports.login = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email })
    const isMatch = await bcrypt.compare(password, user.password);
    if (!user || !isMatch) {
        return res.status(401).json({
            status: 'fail',
            message: 'Incorrect email or password'
        });
    }
    const JWT = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
    res.status(200).json({
        status: 'success',
        token: JWT
    });
}