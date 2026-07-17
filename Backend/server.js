const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('./db');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_key_smart_lms_123!';

// Middleware
app.use(cors());
app.use(express.json());

// Token Authentication Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer <token>

  if (!token) {
    return res.status(401).json({ message: 'Access Denied: No Token Provided' });
  }

  try {
    const verified = jwt.verify(token, JWT_SECRET);
    req.user = verified;
    next();
  } catch (error) {
    res.status(403).json({ message: 'Invalid Token' });
  }
};

// --- AUTHENTICATION ROUTES ---

// 1. Sign Up Route
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { username, email, password, Accyear, dob } = req.body;

    // Validation
    if (!username || !email || !password || !Accyear) {
      return res.status(400).json({ message: 'Please provide all required fields (username, email, password, Accyear)' });
    }

    // Check if user already exists (by email or username)
    const [existingUsers] = await db.query(
      'SELECT * FROM users WHERE email = ? OR username = ?',
      [email, username]
    );

    if (existingUsers.length > 0) {
      const match = existingUsers[0];
      if (match.email === email) {
        return res.status(400).json({ message: 'Email is already registered' });
      }
      return res.status(400).json({ message: 'Username is already taken' });
    }

    // Hash Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Calculate next idusers (as it's not auto-increment)
    const [idResult] = await db.query('SELECT MAX(idusers) AS maxId FROM users');
    const nextId = (idResult[0].maxId || 0) + 1;

    // Format DOB to mysql-compatible format if provided
    const formattedDob = dob ? new Date(dob).toISOString().slice(0, 19).replace('T', ' ') : null;

    // Insert user (userrole set to NULL as it is binary(0))
    await db.query(
      'INSERT INTO users (idusers, username, email, password, profilepic, Accyear, dob, userrole) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [nextId, username, email, hashedPassword, 'avatar1', Accyear, formattedDob, null]
    );

    res.status(201).json({ message: 'User registered successfully!' });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ message: 'Server error during signup', error: error.message });
  }
});

// 2. Login Route
app.post('/api/auth/login', async (req, res) => {
  try {
    const { emailOrUsername, password } = req.body;

    if (!emailOrUsername || !password) {
      return res.status(400).json({ message: 'Please provide both email/username and password' });
    }

    // Find user by email or username
    const [users] = await db.query(
      'SELECT * FROM users WHERE email = ? OR username = ?',
      [emailOrUsername, emailOrUsername]
    );

    if (users.length === 0) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const user = users[0];

    // Check Password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Create JWT Token
    const token = jwt.sign(
      { idusers: user.idusers, email: user.email, username: user.username },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    // Remove password before sending user object
    delete user.password;

    res.status(200).json({
      message: 'Login successful',
      token,
      user
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login', error: error.message });
  }
});

// 3. Get Current User Profile
app.get('/api/auth/me', authenticateToken, async (req, res) => {
  try {
    const [users] = await db.query(
      'SELECT idusers, username, email, profilepic, Accyear, dob, userrole FROM users WHERE idusers = ?',
      [req.user.idusers]
    );

    if (users.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json(users[0]);
  } catch (error) {
    console.error('Fetch profile error:', error);
    res.status(500).json({ message: 'Server error fetching user profile' });
  }
});

// 4. Update Profile
app.put('/api/auth/profile', authenticateToken, async (req, res) => {
  try {
    const { username, profilepic, Accyear, dob } = req.body;
    const userId = req.user.idusers;

    // Check if new username is taken by someone else
    if (username) {
      const [existingUsers] = await db.query(
        'SELECT * FROM users WHERE username = ? AND idusers != ?',
        [username, userId]
      );
      if (existingUsers.length > 0) {
        return res.status(400).json({ message: 'Username is already taken' });
      }
    }

    // Format DOB to mysql-compatible format if provided
    const formattedDob = dob ? new Date(dob).toISOString().slice(0, 19).replace('T', ' ') : null;

    // Construct dynamic update fields
    let query = 'UPDATE users SET ';
    const params = [];

    if (username !== undefined) {
      query += 'username = ?, ';
      params.push(username);
    }
    if (profilepic !== undefined) {
      query += 'profilepic = ?, ';
      params.push(profilepic);
    }
    if (Accyear !== undefined) {
      query += 'Accyear = ?, ';
      params.push(Accyear);
    }
    if (dob !== undefined) {
      query += 'dob = ?, ';
      params.push(formattedDob);
    }

    // Remove trailing comma and space
    query = query.slice(0, -2);
    query += ' WHERE idusers = ?';
    params.push(userId);

    await db.query(query, params);

    // Fetch updated user
    const [updatedUsers] = await db.query(
      'SELECT idusers, username, email, profilepic, Accyear, dob, userrole FROM users WHERE idusers = ?',
      [userId]
    );

    res.status(200).json({
      message: 'Profile updated successfully',
      user: updatedUsers[0]
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Server error updating profile' });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Backend server is running on http://localhost:${PORT}`);
});
