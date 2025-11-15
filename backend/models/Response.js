const mongoose = require('mongoose');

const ResponseSchema = new mongoose.Schema({
  // Allow surveyId as string so responses can be saved without requiring a Mongo ObjectId
  surveyId: { type: String, required: true },
  answer: { type: String, required: true },
  // userId is optional and stored as a string (no auth required)
  userId: { type: String, default: null }
}, { timestamps: true });

module.exports = mongoose.model('Response', ResponseSchema);
