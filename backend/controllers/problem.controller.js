const Problem = require('../models/problem.model');

// @desc    Get all problems for a user
// @route   GET /api/problems
// @access  Private
exports.getProblems = async (req, res) => {
  try {
    const problems = await Problem.find({ user: req.user.id });
    res.status(200).json({
      success: true,
      count: problems.length,
      data: problems,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

// @desc    Get single problem
// @route   GET /api/problems/:id
// @access  Private
exports.getProblem = async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id);

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: 'Problem not found',
      });
    }

    // Make sure user owns problem
    if (problem.user.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to access this problem',
      });
    }

    res.status(200).json({
      success: true,
      data: problem,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

// @desc    Create new problem
// @route   POST /api/problems
// @access  Private
exports.createProblem = async (req, res) => {
  try {
    // Add user to req.body
    req.body.user = req.user.id;

    const problem = await Problem.create(req.body);

    res.status(201).json({
      success: true,
      data: problem,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

// @desc    Update problem
// @route   PUT /api/problems/:id
// @access  Private
exports.updateProblem = async (req, res) => {
  try {
    let problem = await Problem.findById(req.params.id);

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: 'Problem not found',
      });
    }

    // Make sure user owns problem
    if (problem.user.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to update this problem',
      });
    }

    problem = await Problem.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: problem,
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

// @desc    Delete problem
// @route   DELETE /api/problems/:id
// @access  Private
exports.deleteProblem = async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id);

    if (!problem) {
      return res.status(404).json({
        success: false,
        message: 'Problem not found',
      });
    }

    // Make sure user owns problem
    if (problem.user.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to delete this problem',
      });
    }

    await problem.deleteOne();

    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

// @desc    Search problems with filters
// @route   GET /api/problems/search
// @access  Private
exports.searchProblems = async (req, res) => {
  try {
    const { query, topic, difficulty, status, page = 1, limit = 50 } = req.query;
    const filter = { user: req.user.id };

    if (topic) filter.topic = topic;
    if (difficulty) filter.difficulty = difficulty;
    if (status) filter.status = status;

    let mongoQuery;
    if (query) {
      // use text index if available, fallback to regex
      mongoQuery = Problem.find({ $and: [filter, { $text: { $search: query } }] });
    } else {
      mongoQuery = Problem.find(filter);
    }

    const skip = (Math.max(parseInt(page, 10), 1) - 1) * parseInt(limit, 10);
    const results = await mongoQuery.sort({ createdAt: -1 }).skip(skip).limit(parseInt(limit, 10));

    res.status(200).json({ success: true, count: results.length, data: results });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};