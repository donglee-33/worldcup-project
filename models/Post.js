const mongoose = require('mongoose');

const matchSchema = new mongoose.Schema({
  groupName: {
    type: String,
    required: true,
    trim: true
  },
  homeTeam: {
    type: String,
    required: true,
    trim: true
  },
  awayTeam: {
    type: String,
    required: true,
    trim: true
  },
  homeScore: {
    type: Number,
    required: true,
    min: 0
  },
  awayScore: {
    type: Number,
    required: true,
    min: 0
  },
  stadium: {
    type: String,
    trim: true,
    default: ''
  },
  memo: {
    type: String,
    trim: true,
    default: ''
  },
  matchDate: {
    type: Date,
    default: Date.now
  }
}, { timestamps: true });

module.exports = mongoose.model('Match', matchSchema);
