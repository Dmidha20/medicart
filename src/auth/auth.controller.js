const { registerUser, loginUser } = require("./auth.service");

const login = async (req, res) => {
  const result = await loginUser;
  res.json(result);
};

const register = async (req, res) => {
  const result = await registerUser(req.body);
  res.json(result);
};

module.exports = {
  login,
  register,
};
