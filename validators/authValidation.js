const validateRegister = (data) => {
  const errors = [];

  if (!data.fullName)
    errors.push("Full Name is required");

  if (!data.email)
    errors.push("Email is required");

  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

  if (!passwordRegex.test(data.password)) {
    errors.push(
      "Password must contain uppercase, lowercase and number"
    );
  }

  if (data.password !== data.confirmPassword) {
    errors.push("Passwords do not match");
  }

  return errors;
};

module.exports = {
  validateRegister,
};