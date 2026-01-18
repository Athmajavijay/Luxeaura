import User from '../../models/User.js';

export const register = async ({ name, email, password }) => {
  if (!name || !email || !password) {
    const error = new Error('All fields are required');
    error.code = 'VALIDATION_ERROR';
    throw error;
  }

  const userExists = await User.findOne({ email });
  if (userExists) {
    const error = new Error('An account with this email already exists');
    error.code = 'USER_EXISTS';
    throw error;
  }

  return await User.create({ name, email, password });
};

export const login = async (email, password) => {
  if (!email || !password) {
    const error = new Error('Please provide both email and password');
    error.code = 'VALIDATION_ERROR';
    throw error;
  }

  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    const error = new Error('No account found with this email');
    error.code = 'USER_NOT_FOUND';
    throw error;
  }

  const isMatch = await user.matchPassword(password);
  if (!isMatch) {
    const error = new Error('Incorrect password');
    error.code = 'INVALID_PASSWORD';
    throw error;
  }

  return user;
};
