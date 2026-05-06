const roles = require('../config/roles');
// This function checks if a user has a specific permission based on their role.
// It takes a user object and a permission string as arguments.
// If the user has the specified permission, it returns true; otherwise, it returns false.
/**
 * Checks if a user has a specific permission based on their role.
 * @param {Object} user - The user object containing role information.
 * @param {string} permission - The permission to check.
 * @returns {boolean} - Returns true if the user has the permission, false otherwise.
 */

function can(user, permission) {

  if (!user || !user.role) return false;
  // Example permission logic
  if (user.role === 'admin') {
    return true;
  }
  const permissions = roles[user.role] || [];
  return permissions.includes(permission);
}

module.exports = can;