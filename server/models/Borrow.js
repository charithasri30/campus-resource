const mongoose = require('../db');

const borrowSchema = new mongoose.Schema({
  resourceId: String,
  borrower: String,
  owner: String,
  status: { type: String, default: "Pending" }
});

module.exports = mongoose.model('Borrow', borrowSchema);
