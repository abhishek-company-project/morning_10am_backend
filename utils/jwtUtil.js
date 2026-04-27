// src/utils/jwtUtil.js

import jwt from 'jsonwebtoken'

const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email ,role:user.role },
    process.env.JWT_SECRET,
    { expiresIn: "15m" }
  );
};

const verifyToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};

export { generateToken, verifyToken };