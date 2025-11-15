const mongoose = require('mongoose');

const SurveySchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [{ type: String }],
  createdBy: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Survey', SurveySchema);
