
const Result = require("../models/Result");

// GET RESULTS FOR LOGGED-IN USER
const getMyResults = async (userId) => {
  const results = await Result.find({ user: userId })
    .populate("quiz", "title description duration")
    .sort({ createdAt: -1 });

  return results;
};

module.exports = {
  getMyResults
};
