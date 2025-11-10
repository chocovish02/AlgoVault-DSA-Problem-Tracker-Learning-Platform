const mongoose = require('mongoose');

const problemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true,
  },
  topic: {
    type: String,
    required: [true, 'Please add a topic'],
    enum: [
      'Arrays',
      'Strings',
      'LinkedList',
      'Stack',
      'Queue',
      'Tree',
      'Graph',
      'Dynamic Programming',
      'Recursion',
      'Sorting',
      'Searching',
      'Other'
    ],
  },
  difficulty: {
    type: String,
    required: [true, 'Please add difficulty level'],
    enum: ['Easy', 'Medium', 'Hard'],
  },
  status: {
    type: String,
    enum: ['Solved', 'Unsolved', 'In Progress'],
    default: 'Unsolved',
  },
  link: {
    type: String,
    required: [true, 'Please add a problem link'],
  },
  notes: {
    type: String,
    default: '',
  },
  dateSolved: {
    type: Date,
  },
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Add index for better search performance
problemSchema.index({ title: 'text' });

module.exports = mongoose.model('Problem', problemSchema);