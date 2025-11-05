const mongoose = require('../db');

const resourceSchema = new mongoose.Schema({
  title: String,
  description: String,
  owner: String,
  status: { type: String, default: "Available" }
});

module.exports = mongoose.model('Resource', resourceSchema);
