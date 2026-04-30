const User = require('./schemas/userSchema');

class UserModel {
  // Create new user
  static async createUser(userData) {
    try {
      const user = new User(userData);
      await user.save();
      
      return {
        id: user._id,
        name: user.name,
        email: user.email,
        nic: user.nic,
        role: user.role,
        createdAt: user.createdAt
      };
    } catch (error) {
      throw error;
    }
  }

  // Find user by email
  static async findByEmail(email) {
    try {
      const user = await User.findOne({ email: email.toLowerCase() });
      if (!user) return null;
      
      return {
        id: user._id,
        name: user.name,
        email: user.email,
        nic: user.nic,
        password: user.password,
        role: user.role,
        createdAt: user.createdAt
      };
    } catch (error) {
      throw error;
    }
  }

  // Find user by ID
  static async findById(userId) {
    try {
      const user = await User.findById(userId);
      if (!user) return null;
      
      return {
        id: user._id,
        name: user.name,
        email: user.email,
        nic: user.nic,
        role: user.role,
        createdAt: user.createdAt
      };
    } catch (error) {
      throw error;
    }
  }

  // Check if email exists
  static async emailExists(email) {
    try {
      const user = await User.findOne({ email: email.toLowerCase() });
      return !!user;
    } catch (error) {
      throw error;
    }
  }

  // Check if NIC exists
  static async nicExists(nic) {
    try {
      const user = await User.findOne({ nic });
      return !!user;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = UserModel;