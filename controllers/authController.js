const authPresenter = require("../presenters/authPresenter");

// REGISTER
const register = async (req, res) => {
  try {
    const result = await authPresenter.registerUser(req.body);

    res.status(201).json({
      success: true,
      message: "Registration successful.",
      data: result
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// LOGIN
const login = async (req, res) => {
  try {
    const result = await authPresenter.loginUser(req.body);

    res.status(200).json({
      success: true,
      message: "Login successful.",
      data: result
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: error.message
    });
  }
};

// LOGOUT
const logout = async (req, res) => {
  try {
    const result = await authPresenter.logoutUser(req.user.id);

    res.status(200).json({
      success: true,
      ...result
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Logout failed."
    });
  }
};

module.exports = {
  register,
  login,
  logout
};