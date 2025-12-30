exports.validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

exports.validatePassword = (password) => {
  return password && password.length >= 6;
};

exports.validateRequired = (fields, body) => {
  const missing = [];
  fields.forEach(field => {
    if (!body[field] || body[field].trim() === '') {
      missing.push(field);
    }
  });
  return missing;
};
