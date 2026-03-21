const crypto = require('crypto');

// Generate 6-digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Generate unique cyber crime number (CCN format)
const generateCyberCrimeNumber = () => {
  const year = new Date().getFullYear();
  const random = crypto.randomBytes(4).toString('hex').toUpperCase();
  return `CCN-${year}-${random}`;
};

// Generate unique ID for user login (format: CS-XXXX-XXXX)
const generateUniqueId = () => {
  const part1 = crypto.randomBytes(2).toString('hex').toUpperCase();
  const part2 = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `CS-${part1}-${part2}`;
};

// Generate complaint ID
const generateComplaintId = () => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `CMP-${timestamp}-${random}`;
};

// Generate admin session ID
const generateAdminId = () => {
  return crypto.randomBytes(6).toString('hex').toUpperCase();
};

// Validate Aadhaar number (12 digits, Verhoeff algorithm check - simplified)
const validateAadhaar = (aadhaar) => {
  const cleaned = aadhaar.replace(/\s/g, '');
  if (!/^\d{12}$/.test(cleaned)) return false;
  // First digit cannot be 0 or 1
  if (['0', '1'].includes(cleaned[0])) return false;
  return true;
};

// Validate password strength
const validatePassword = (password) => {
  const minLength = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  
  if (!minLength) return { valid: false, message: 'Password must be at least 8 characters' };
  if (!hasUpper) return { valid: false, message: 'Password must contain at least one uppercase letter' };
  if (!hasLower) return { valid: false, message: 'Password must contain at least one lowercase letter' };
  if (!hasNumber) return { valid: false, message: 'Password must contain at least one number' };
  if (!hasSpecial) return { valid: false, message: 'Password must contain at least one special character' };
  return { valid: true };
};

// Validate username (alphanumeric, underscore, 3-20 chars)
const validateUsername = (username) => {
  if (username.length < 3 || username.length > 20) {
    return { valid: false, message: 'Username must be between 3 and 20 characters' };
  }
  if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    return { valid: false, message: 'Username can only contain letters, numbers, and underscores' };
  }
  // Block offensive words (basic list)
  const blocked = ['admin', 'root', 'system', 'alex', 'cybersafe'];
  if (blocked.some(w => username.toLowerCase().includes(w))) {
    return { valid: false, message: 'This username is not allowed' };
  }
  return { valid: true };
};

// Mask sensitive data
const maskAadhaar = (aadhaar) => {
  return 'XXXX-XXXX-' + aadhaar.slice(-4);
};

const maskEmail = (email) => {
  const [user, domain] = email.split('@');
  return user.slice(0, 2) + '***@' + domain;
};

module.exports = {
  generateOTP,
  generateCyberCrimeNumber,
  generateUniqueId,
  generateComplaintId,
  generateAdminId,
  validateAadhaar,
  validatePassword,
  validateUsername,
  maskAadhaar,
  maskEmail
};
