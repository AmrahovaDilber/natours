const catchAsync = require('../utils/catchAsync')
const User = require('./../models/userModel')
const AppError = require('../utils/appError');
const jwt = require('jsonwebtoken');

const signToken = id => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });


exports.signup = catchAsync(async (req, res, next) => {
    const newUser = await User.create({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password,
        passwordConfirm: req.body.passwordConfirm
    });

    const token = signToken(newUser._id);
    res.status(200).json({
        status: 'success',
        data: {
            user: newUser,
            token: token
        }
    })
})

exports.login = catchAsync(async (req, res, next) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    const isMatch = await user.correctPassword(password, user.password);
    if (!user || !isMatch) {
        return next(new AppError('Incorrect email or password', 401));
    }
    const JWT = signToken(user._id);
    res.status(200).json({
        status: 'success',
        token: JWT
    });
});

exports.protect = catchAsync(async (req, res, next) => {
    // Get token from headers
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
        return next(new AppError('You are not logged in! Please log in to get access.', 401));
    }

    // Validate token
    const decoded = await jwt.verify(token, process.env.JWT_SECRET);

    // Check if user still exists
    const currentUser = await User.findById(decoded.id);
    if (!currentUser) {
        return next(new AppError('The user belonging to this token no longer exists.', 401));
    }
    if (currentUser.changedPasswordAfter(decoded.iat)) {
        return next(new AppError('User recently changed password! Please log in again.', 401));
    }
  
    // Grant access to protected route
    req.user = currentUser;
    next();
});

exports.restrictTo=(...roles)=>{
    return (req,res,next)=>{
        //roles ['admin', 'lead-guide']
        if (!roles.includes(req.user.role)) {
            return next(new AppError('You do not have permission to perform this action', 403));
        }
        next();
    }
}

//Pasword reset
//1. User sends request to /resetPassword
//2. Generate a reset token and send it to user's email
//3. User sends new password along with the token to /resetPassword/:token
//4. Verify the token and update the password if valid
exports.forgotPassword=catchAsync(async(req,res,next)=>{
const user=await User.findOne({email:req.body.email})
if(!user){
    return next(new AppError('There is no user with email address',404))
}

const resetToken = user.createPasswordResetToken();
await user.save({ validateBeforeSave: false });

const resetURL = `${req.protocol}://${req.get('host')}/api/v1/users/resetPassword/${resetToken}`;

const message = `Forgot your password? Submit a PATCH request with your new password and passwordConfirm to: ${resetURL}.\nIf you didn't forget your password, please ignore this email.`;
try {
    await sendEmail({
        email: user.email,
        subject: 'Your password reset token (valid for 10 min)',
        message
    });
    res.status(200).json({
        status: 'success',
        message: 'Token sent to email!',
        resetURL: resetURL
    });
} catch (err) {
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save({ validateBeforeSave: false });
    return next(new AppError('There was an error sending the email. Try again later!', 500));
}
});

exports.resetPassword=(req,res,next)=>{

}