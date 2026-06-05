import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Alert } from '@mui/material';
import { useNavigate, Link } from 'react-router-dom';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  
  const [step, setStep] = useState(1); // 1 = Ask Email, 2 = Ask OTP & Password
  const [msg, setMsg] = useState({ type: '', text: '' });
  const navigate = useNavigate();

  // Submit Step 1: Request OTP
  const handleRequestOtp = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      setMsg({ type: 'success', text: data.message });
      setStep(2); 
    } catch (err) {
      setMsg({ type: 'error', text: err.message });
    }
  };

  
  const handleResetPassword = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp, newPassword }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      setMsg({ type: 'success', text: 'Password changed! Moving to login...' });
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setMsg({ type: 'error', text: err.message });
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', bgcolor: '#f5f5f5' }}>
      <Box sx={{ width: '100%', maxWidth: '400px', bgcolor: '#fff', p: 4, borderRadius: 2, boxShadow: 2, textAlign: 'center' }}>
        
        <Typography variant="h5" fontWeight="bold" mb={1}>Reset Password</Typography>
        <Typography variant="body2" color="text.secondary" mb={3}>
          {step === 1 ? 'Enter your email to receive a temporary verification code' : 'Enter your verification OTP and write your new password'}
        </Typography>

        {msg.text && <Alert severity={msg.type} sx={{ mb: 2, textAlign: 'left' }}>{msg.text}</Alert>}

        {step === 1 ? (
          <form onSubmit={handleRequestOtp}>
            <TextField label="Email Address" type="email" fullWidth required value={email} onChange={(e) => setEmail(e.target.value)} margin="normal" />
            <Button type="submit" variant="contained" fullWidth sx={{ mt: 2, py: 1.2, bgcolor: '#222', '&:hover': { bgcolor: '#000' } }}>Send OTP</Button>
          </form>
        ) : (
          <form onSubmit={handleResetPassword}>
            <TextField label="6-Digit OTP Code" type="text" fullWidth required value={otp} onChange={(e) => setOtp(e.target.value)} margin="normal" />
            <TextField label="New Password" type="password" fullWidth required value={newPassword} onChange={(e) => setNewPassword(e.target.value)} margin="normal" />
            <Button type="submit" variant="contained" fullWidth sx={{ mt: 2, py: 1.2, bgcolor: '#222', '&:hover': { bgcolor: '#000' } }}>Update Password</Button>
          </form>
        )}

        <Typography sx={{ mt: 3 }}>
          <Link to="/login" style={{ textDecoration: 'none', color: '#1976d2', fontWeight: 500 }}>Back to Login</Link>
        </Typography>
      </Box>
    </Box>
  );
};

export default ForgotPassword;