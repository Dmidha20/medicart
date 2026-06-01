const registerUser = async (userData) => {
  return {
    message: "User registered from service",
    data: userData,
  };
};

const loginUser = async () => {
  return {
    message: "User logged in from service",
  };
};

module.exports = {
  registerUser,
  loginUser,
};