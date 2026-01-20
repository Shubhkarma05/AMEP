const service = require("./auth.service");

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const data = await service.login(email, password);
    res.json(data);
  } catch (err) {
    res.status(401).json({ message: err.message });
  }
};
