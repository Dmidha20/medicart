const User = require("../user/user.model");

const bcrypt = require("bcryptjs");

const registerUser = async (userData) => {
  const existingUser = await User.findOne({
    email: userData.email,
  });
  if (existingUser) {
    throw new Error("user already exists");
  }
  const hashedPassword = await bcrypt.hash(userData.password, 10);
  const newUser = await User.create({
    name: userData.name,
    email: userData.email,
    password: hashedPassword,
  });
  return {
    message: "User registered from service",
     data: {
    id: newUser._id,
    name: newUser.name,
    email: newUser.email,
  },
  };
};

const loginUser = async (userData) => {
  const user = await User.findOne({
    email: userData.email,
  });
  if (!user) {
    throw new Error("User not found");
  }
  const isPasswordCorrect = await bcrypt.compare(
    userData.password,
    user.password,
  );
  if (!isPasswordCorrect) {
    throw new Error("Invalid credentials");
  }
  return {
    message: "Login successful",
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  };
};

module.exports = {
  registerUser,
  loginUser,
};
