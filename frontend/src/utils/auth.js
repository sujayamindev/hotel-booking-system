/**
 * Authentication Utility
 * Handles JWT token storage and retrieval
 */

const TOKEN_KEY = 'hbs_token';
const USER_KEY = 'hbs_user';

/**
 * Store the JWT token and user data after login
 */
export const setAuthData = (token, user) => {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

/**
 * Get the stored JWT token
 */
export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

/**
 * Get the stored user data
 */
export const getStoredUser = () => {
  const userStr = localStorage.getItem(USER_KEY);
  if (userStr) {
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  }
  return null;
};

/**
 * Remove auth data (logout)
 */
export const clearAuthData = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = () => {
  const token = getToken();
  if (!token) return false;
  
  // Check if token is expired
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.exp * 1000 > Date.now();
  } catch {
    return false;
  }
};

/**
 * Get user type from stored data
 */
export const getUserType = () => {
  const user = getStoredUser();
  return user?.userType || null;
};

/**
 * Check if current user is admin
 */
export const isAdmin = () => {
  return getUserType() === 'admin';
};

export default {
  setAuthData,
  getToken,
  getStoredUser,
  clearAuthData,
  isAuthenticated,
  getUserType,
  isAdmin
};
