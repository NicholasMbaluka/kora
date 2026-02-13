// Input validators
module.exports = {
  isEmail: email => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email),
  isStrongPassword: pwd => pwd.length >= 8 && /[A-Z]/.test(pwd) && /[0-9]/.test(pwd),
  isSKU: sku => /^[A-Z0-9]{6,}$/.test(sku),
  isPrice: price => typeof price === 'number' && price > 0,
};