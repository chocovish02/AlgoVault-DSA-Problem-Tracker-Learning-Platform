const Problem = require('../models/problem.model');

// @desc    Get user statistics
// @route   GET /api/stats
// @access  Private
exports.getStats = async (req, res) => {
  try {
    // Get total problems
    const userId = req.user._id || req.user.id;
    const totalProblems = await Problem.countDocuments({ user: userId });

    // Get solved vs unsolved count
    const solvedCount = await Problem.countDocuments({
      user: userId,
      status: 'Solved'
    });
    const unsolvedCount = totalProblems - solvedCount;

    // Get distribution by topic
    const topicDistribution = await Problem.aggregate([
      { $match: { user: typeof userId === 'string' ? require('mongoose').Types.ObjectId(userId) : userId } },
      { $group: { _id: '$topic', count: { $sum: 1 } } }
    ]);

    // distribution by difficulty
    const difficultyDistribution = await Problem.aggregate([
      { $match: { user: typeof userId === 'string' ? require('mongoose').Types.ObjectId(userId) : userId } },
      { $group: { _id: '$difficulty', count: { $sum: 1 } } }
    ]);

    // Get weekly solving streak
    // weekly solved counts (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setHours(0,0,0,0);
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6); // include today => 7 days

    const weeklyAgg = await Problem.aggregate([
      {
        $match: {
          user: typeof userId === 'string' ? require('mongoose').Types.ObjectId(userId) : userId,
          status: 'Solved',
          dateSolved: { $gte: sevenDaysAgo }
        }
      },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$dateSolved' } },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id': 1 } }
    ]);

    // Normalize to last 7 days with zeros
    const weeklyStreak = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(sevenDaysAgo);
      d.setDate(sevenDaysAgo.getDate() + i);
      const key = d.toISOString().slice(0, 10);
      const found = weeklyAgg.find(w => w._id === key);
      weeklyStreak.push({ date: key, count: found ? found.count : 0 });
    }

    res.status(200).json({
      success: true,
      data: {
        totalProblems,
        solvedCount,
        unsolvedCount,
        topicDistribution,
        difficultyDistribution,
        weeklyStreak
      }
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message
    });
  }
};