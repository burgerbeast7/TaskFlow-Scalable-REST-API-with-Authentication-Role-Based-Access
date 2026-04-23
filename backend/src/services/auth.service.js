const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../config/database');
const config = require('../config');
const ApiError = require('../utils/ApiError');

const SALT_ROUNDS = 12;

/**
 * Registers a new user.
 * Hashes password, checks for duplicate email, returns JWT token.
 */
const register = async ({ name, email, password, role = 'user' }) => {
  // Check if email already exists
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw ApiError.conflict('A user with this email already exists.');
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  // Create user
  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      role,
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
    },
  });

  // Generate JWT
  const token = generateToken(user);

  return { user, token };
};

/**
 * Authenticates a user with email and password.
 * Returns user data and JWT token on success.
 */
const login = async ({ email, password }) => {
  // Find user by email
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw ApiError.unauthorized('Invalid email or password.');
  }

  // Verify password
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw ApiError.unauthorized('Invalid email or password.');
  }

  // Strip password from response
  const { password: _, ...userWithoutPassword } = user;

  // Generate JWT
  const token = generateToken(userWithoutPassword);

  return { user: userWithoutPassword, token };
};

/**
 * Returns the current authenticated user's profile.
 */
const getProfile = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      _count: { select: { tasks: true } },
    },
  });

  if (!user) {
    throw ApiError.notFound('User not found.');
  }

  return user;
};

/**
 * Generates a signed JWT token for a user.
 */
const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    config.jwt.secret,
    { expiresIn: config.jwt.expiresIn }
  );
};

module.exports = { register, login, getProfile };
