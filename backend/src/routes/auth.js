const express = require('express');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const generateToken = require('../utils/generateToken');
const { generateOTP, sendVerificationOTP, sendPasswordResetOTP } = require('../services/emailService');

const router = express.Router();

// POST /api/v1/auth/register
router.post(
  '/register',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, password } = req.body;
    try {
      // Check if user already exists
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: 'User already exists' });
      }

      // Generate OTP
      const otp = generateOTP();
      const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

      // Create new user (not verified yet)
      const user = new User({ 
        name, 
        email, 
        password,
        verificationOTP: otp,
        verificationOTPExpires: otpExpires,
        isVerified: false
      });
      await user.save();

      // Send OTP email and report status
      let emailSent = true;
      try {
        await sendVerificationOTP(email, otp, name);
      } catch (emailError) {
        emailSent = false;
        console.error('Failed to send verification email:', emailError);
      }

      return res.status(201).json({
        message: emailSent
          ? 'Registration successful. Please check your email for OTP verification.'
          : 'Registration successful. Email sending failed, but OTP is generated.',
        userId: user._id,
        email: user.email,
        requiresVerification: true,
        emailSent,
        ...(process.env.NODE_ENV !== 'production' ? { devOtp: otp } : {})
      });
    } catch (err) {
      return res.status(500).json({ message: 'Server error' });
    }
  }
);

// POST /api/v1/auth/login
router.post(
  '/login',
  [body('email').isEmail().withMessage('Valid email is required'), body('password').notEmpty().withMessage('Password is required')],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;
    try {
      console.log('Login attempt for:', email);
      const user = await User.findOne({ email });
      if (!user) {
        console.log('User not found:', email);
        return res.status(401).json({ message: 'Invalid credentials' });
      }
      
      console.log('User found:', user.email, 'Role:', user.role);
      const match = await user.matchPassword(password);
      console.log('Password match:', match);
      
      if (!match) {
        console.log('Password mismatch for:', email);
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      // Check if email is verified (Admins can bypass verification)
      if (user.role !== 'Admin' && !user.isVerified) {
        return res.status(403).json({ 
          message: 'Please verify your email first',
          requiresVerification: true,
          userId: user._id,
          email: user.email
        });
      }

      const token = generateToken(user._id);
      console.log('Login successful for:', email);
      return res.json({
        token,
        user: { id: user._id, name: user.name, email: user.email, role: user.role },
      });
    } catch (err) {
      console.error('Login error:', err);
      return res.status(500).json({ message: 'Server error' });
    }
  }
);

// POST /api/v1/auth/verify-email
router.post(
  '/verify-email',
  [
    body('userId').notEmpty().withMessage('User ID is required'),
    body('otp').isLength({ min: 6, max: 6 }).withMessage('OTP must be 6 digits'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { userId, otp } = req.body;
    try {
      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      if (user.isVerified) {
        return res.status(400).json({ message: 'Email already verified' });
      }

      // Check OTP
      if (user.verificationOTP !== otp) {
        return res.status(400).json({ message: 'Invalid OTP' });
      }

      // Check if OTP expired
      if (new Date() > user.verificationOTPExpires) {
        return res.status(400).json({ message: 'OTP has expired. Please request a new one.' });
      }

      // Verify user
      user.isVerified = true;
      user.verificationOTP = undefined;
      user.verificationOTPExpires = undefined;
      await user.save();

      const token = generateToken(user._id);
      return res.json({
        message: 'Email verified successfully',
        token,
        user: { id: user._id, name: user.name, email: user.email, role: user.role },
      });
    } catch (err) {
      console.error('Verification error:', err);
      return res.status(500).json({ message: 'Server error' });
    }
  }
);

// POST /api/v1/auth/resend-otp
router.post(
  '/resend-otp',
  [body('email').isEmail().withMessage('Valid email is required')],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email } = req.body;
    try {
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      if (user.isVerified) {
        return res.status(400).json({ message: 'Email already verified' });
      }

      // Generate new OTP
      const otp = generateOTP();
      const otpExpires = new Date(Date.now() + 10 * 60 * 1000);

      user.verificationOTP = otp;
      user.verificationOTPExpires = otpExpires;
      await user.save();

      // Send OTP email (do not fail the endpoint if email provider rejects)
      let emailSent = true;
      try {
        await sendVerificationOTP(email, otp, user.name);
      } catch (emailError) {
        emailSent = false;
        console.error('Resend OTP email error:', emailError);
      }

      return res.json({
        message: emailSent ? 'OTP sent successfully' : 'OTP generated but email failed to send',
        emailSent,
        ...(process.env.NODE_ENV !== 'production' ? { devOtp: otp } : {})
      });
    } catch (err) {
      console.error('Resend OTP error:', err);
      return res.status(500).json({ message: 'Server error' });
    }
  }
);

// POST /api/v1/auth/forgot-password
router.post(
  '/forgot-password',
  [body('email').isEmail().withMessage('Valid email is required')],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email } = req.body;
    try {
      const user = await User.findOne({ email });
      if (!user) {
        // Don't reveal if user exists
        return res.json({ message: 'If the email exists, you will receive a password reset code.' });
      }

      // Generate OTP for password reset
      const otp = generateOTP();
      const otpExpires = new Date(Date.now() + 10 * 60 * 1000);

      user.resetPasswordOTP = otp;
      user.resetPasswordOTPExpires = otpExpires;
      await user.save();

      // Send password reset OTP
      let emailSent = true;
      try {
        await sendPasswordResetOTP(email, otp, user.name);
      } catch (emailError) {
        emailSent = false;
        console.error('Forgot password email error:', emailError);
      }

      return res.json({ 
        message: emailSent ? 'Password reset code sent to your email' : 'Password reset code generated but email failed to send',
        userId: user._id,
        emailSent,
        ...(process.env.NODE_ENV !== 'production' ? { devOtp: otp } : {})
      });
    } catch (err) {
      console.error('Forgot password error:', err);
      return res.status(500).json({ message: 'Server error' });
    }
  }
);

// POST /api/v1/auth/verify-reset-otp
router.post(
  '/verify-reset-otp',
  [
    body('userId').notEmpty().withMessage('User ID is required'),
    body('otp').isLength({ min: 6, max: 6 }).withMessage('OTP must be 6 digits'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { userId, otp } = req.body;
    try {
      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      // Check OTP
      if (user.resetPasswordOTP !== otp) {
        return res.status(400).json({ message: 'Invalid OTP' });
      }

      // Check if OTP expired
      if (new Date() > user.resetPasswordOTPExpires) {
        return res.status(400).json({ message: 'OTP has expired. Please request a new one.' });
      }

      return res.json({ message: 'OTP verified successfully', verified: true });
    } catch (err) {
      console.error('Verify reset OTP error:', err);
      return res.status(500).json({ message: 'Server error' });
    }
  }
);

// POST /api/v1/auth/reset-password
router.post(
  '/reset-password',
  [
    body('userId').notEmpty().withMessage('User ID is required'),
    body('otp').isLength({ min: 6, max: 6 }).withMessage('OTP must be 6 digits'),
    body('newPassword').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { userId, otp, newPassword } = req.body;
    try {
      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      // Check OTP
      if (user.resetPasswordOTP !== otp) {
        return res.status(400).json({ message: 'Invalid OTP' });
      }

      // Check if OTP expired
      if (new Date() > user.resetPasswordOTPExpires) {
        return res.status(400).json({ message: 'OTP has expired. Please request a new one.' });
      }

      // Update password
      user.password = newPassword;
      user.resetPasswordOTP = undefined;
      user.resetPasswordOTPExpires = undefined;
      await user.save();

      return res.json({ message: 'Password reset successfully' });
    } catch (err) {
      console.error('Reset password error:', err);
      return res.status(500).json({ message: 'Server error' });
    }
  }
);

module.exports = router;
