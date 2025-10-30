const fs = require("fs");
const path = require("path");

const USERS_DB_PATH = path.join(__dirname, "../data/users.json");

// Read users database
function readUsersDB() {
  try {
    const data = fs.readFileSync(USERS_DB_PATH, "utf8");
    return JSON.parse(data);
  } catch (error) {
    // If file doesn't exist, create default structure
    const defaultData = {
      users: [
        {
          id: 1,
          name: "Mock User",
          email: "mockuser@example.com",
          cart: [],
          createdAt: new Date().toISOString(),
        },
      ],
      currentUserId: 1,
    };
    writeUsersDB(defaultData);
    return defaultData;
  }
}

// Write users database
function writeUsersDB(data) {
  try {
    fs.writeFileSync(USERS_DB_PATH, JSON.stringify(data, null, 2), "utf8");
    return true;
  } catch (error) {
    console.error("Error writing to users DB:", error);
    throw new Error("Failed to save user data");
  }
}

// Get current user
function getCurrentUser() {
  const db = readUsersDB();
  const user = db.users.find((u) => u.id === db.currentUserId);
  if (!user) {
    throw new Error("User not found");
  }
  return user;
}

// Get user by ID
function getUserById(userId) {
  const db = readUsersDB();
  return db.users.find((u) => u.id === userId);
}

// Update user
function updateUser(userId, updates) {
  const db = readUsersDB();
  const userIndex = db.users.findIndex((u) => u.id === userId);
  if (userIndex === -1) {
    throw new Error("User not found");
  }
  db.users[userIndex] = { ...db.users[userIndex], ...updates };
  writeUsersDB(db);
  return db.users[userIndex];
}

// Get user cart
function getUserCart(userId) {
  const user = getUserById(userId);
  if (!user) {
    throw new Error("User not found");
  }
  return user.cart || [];
}

// Update user cart
function updateUserCart(userId, cart) {
  const db = readUsersDB();
  const userIndex = db.users.findIndex((u) => u.id === userId);
  if (userIndex === -1) {
    throw new Error("User not found");
  }
  db.users[userIndex].cart = cart;
  writeUsersDB(db);
  return cart;
}

module.exports = {
  readUsersDB,
  writeUsersDB,
  getCurrentUser,
  getUserById,
  getUserCart,
  updateUserCart,
  updateUser,
};

