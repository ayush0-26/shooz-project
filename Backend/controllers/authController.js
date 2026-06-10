import User from '../models/User.js';

import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import nodemailer from 'nodemailer';
// register user
export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: 'User already exists with this email' });
        }

        user = new User({ name, email, password });
        await user.save();

        res.status(201).json({ message: 'User registered successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// login user
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid Email or Password' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid Email or Password' });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

        res.status(200).json({
            message: 'Login successful',
            token,
            user: { id: user._id, name: user.name, email: user.email }
        });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// forgot password
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: 'Email not found!' });
    }

    
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

   
    user.resetOTP = otp;
    user.resetOTPExpires = Date.now() + 2 * 60 * 1000;
    await user.save();

    
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Send Mail
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: user.email,
      subject: 'SHOOZ - Password Reset OTP',
      text: `Your OTP code is: ${otp}. It expires in 2 minutes.`,
    });

    res.status(200).json({ message: 'OTP sent to your email!' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// reset password
export const resetPassword = async (req, res) => {
    try{
        const {email, otp, newPassword} = req.body;

        const user = await User.findOne({email,
            resetOTP: otp,
            resetOTPExpires: { $gt: Date.now() }
        });
        if(!user){
            return res.status(400).json({message: 'Invalid OTP or OTP expired!'});
        }
        user.password = newPassword;

        user.resetOTP = undefined;
        user.resetOTPExpires = undefined;
        await user.save();

        res.status(200).json({message: 'Password reset successful!'});
    } catch (error) {
        res.status(500).json({message: 'Server error', error: error.message});
    }
};