import AsyncStorage from '@react-native-async-storage/async-storage';

// Simple in-memory storage for demo purposes
// In a real app, this would connect to a backend API

// User roles
const USER_ROLES = {
  LESSEE: 'Lessee',
  LESSOR: 'Lessor',
  ADMIN: 'Admin'
};

const USERS_KEY = 'users';
const CURRENT_USER_KEY = 'currentUser';

// Initialize with some sample users including an admin
const initializeUsers = async () => {
  try {
    // Force reinitialize users for demo purposes
    const initialUsers = {
      'demo@example.com': {
        id: 1,
        email: 'demo@example.com',
        password: 'demo123', // In a real app, this would be hashed
        fullName: 'Demo User',
        avatar: 'DU',
        memberSince: 'May 2023',
        role: 'Lessee'
      },
      'admin@example.com': {
        id: 2,
        email: 'admin@example.com',
        password: 'admin123', // In a real app, this would be hashed
        fullName: 'Admin User',
        avatar: 'AU',
        memberSince: 'January 2023',
        role: 'Admin'
      }
    };
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(initialUsers));
  } catch (error) {
    console.error('Error initializing users:', error);
  }
};

// Register a new user
export const registerUser = async (userData) => {
  try {
    await initializeUsers();
    
    const { email, password, fullName, role } = userData;
    
    // Check if user already exists
    const usersJson = await AsyncStorage.getItem(USERS_KEY);
    const users = usersJson ? JSON.parse(usersJson) : {};
    
    if (users[email]) {
      throw new Error('User with this email already exists');
    }
    
    // Create new user
    const newUser = {
      id: Date.now(), // Simple ID generation
      email,
      password, // In a real app, this would be hashed
      fullName,
      avatar: fullName ? fullName.charAt(0).toUpperCase() : email.charAt(0).toUpperCase(),
      memberSince: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      role: role || 'Lessee' // Use provided role or default to Lessee
    };
    
    users[email] = newUser;
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
    
    return { success: true, user: newUser };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Login user
export const loginUser = async (email, password) => {
  try {
    await initializeUsers();
    
    const usersJson = await AsyncStorage.getItem(USERS_KEY);
    const users = usersJson ? JSON.parse(usersJson) : {};
    
    const user = users[email];
    
    if (!user) {
      throw new Error('User not found. Please check your email.');
    }
    
    if (user.password !== password) {
      throw new Error('Incorrect password. Please try again.');
    }
    
    // Save current user
    await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    
    return { success: true, user };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Get current user
export const getCurrentUser = async () => {
  try {
    const userJson = await AsyncStorage.getItem(CURRENT_USER_KEY);
    return userJson ? JSON.parse(userJson) : null;
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
};

// Logout user
export const logoutUser = async () => {
  try {
    await AsyncStorage.removeItem(CURRENT_USER_KEY);
    return { success: true };
  } catch (error) {
    console.error('Error logging out:', error);
    return { success: false, error: error.message };
  }
};

// Check if user is authenticated
export const isAuthenticated = async () => {
  try {
    const user = await getCurrentUser();
    return !!user;
  } catch (error) {
    console.error('Error checking authentication:', error);
    return false;
  }
};

// Check user roles
export const isLessee = (user) => {
  return user && user.role === USER_ROLES.LESSEE;
};

export const isLessor = (user) => {
  return user && user.role === USER_ROLES.LESSOR;
};

export const isAdmin = (user) => {
  return user && user.role === USER_ROLES.ADMIN;
};

export const getUserRole = (user) => {
  return user ? user.role : null;
};