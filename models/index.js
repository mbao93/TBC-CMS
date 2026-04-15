// models/index.js

const Order = require('./Order');
const User = require('./User');
const Role = require('./Role');
const UserGroup = require('./userGroup');
const Category = require('./Category');
const department = require('./department').default;
const product = require('./product');
const tag = require('./tag');
const Content = require('./Content');
// Import other models as needed

module.exports = {
  Order,
  User,
  Role,
  UserGroup,
  Category,
  department,
  product,
  tag,
  Content
  // Export other models here
};
