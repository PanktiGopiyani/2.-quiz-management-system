
const resultPresenter = require("../presenters/resultPresenter");

// GET RESULTS FOR LOGGED-IN USER
const getMyResults = async (req, res) => {
  try {
    const results = await resultPresenter.getMyResults(req.user.id);

    res.status(200).json({
      success: true,
      message: "Results fetched successfully.",
      data: results
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getMyResults
};
