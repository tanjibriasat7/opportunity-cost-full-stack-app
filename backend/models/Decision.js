const mongoose = require('mongoose');

const DecisionSchema = new mongoose.Schema({
  option1: {
    type: String,
    required: true,
    trim: true
  },
  option2: {
    type: String,
    required: true,
    trim: true
  },
  city: {
    type: String,
    trim: true,
    default: ''
  },
  monthlyIncome: {
    type: String,
    trim: true,
    default: ''
  },
  age: {
    type: Number,
    min: 1,
    max: 120
  },
  riskTolerance: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium'
  },
  aiResult: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Decision', DecisionSchema);