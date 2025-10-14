module.exports = {
  PORT: process.env.PORT || 5002,
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/blog-management-system',
  NODE_ENV: process.env.NODE_ENV || 'development'
};
