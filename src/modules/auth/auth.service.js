const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const AuthUser = require("./auth.model");

exports.login = async (email, password) => {
  const user = await AuthUser.findOne({ email });
  if (!user) throw new Error("Invalid credentials");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error("Invalid credentials");

  const token = jwt.sign(
    { userId: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  return { token, role: user.role };
};
