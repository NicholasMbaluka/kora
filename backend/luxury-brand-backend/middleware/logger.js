// Simple request logger
module.exports = function(req, res, next) {
  console.log(`${req.method} ${req.url}`);
  next();
};