exports.profile = async (req, res) => {
  res.json({
    message: "Protected Route",
    user: req.user,
  });
};