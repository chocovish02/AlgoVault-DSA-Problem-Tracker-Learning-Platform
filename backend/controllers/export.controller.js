const Problem = require('../models/problem.model');

// @desc Export problems CSV for user
// @route GET /api/export
// @access Private
exports.exportCSV = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const problems = await Problem.find({ user: userId }).sort({ createdAt: -1 }).lean();

    // CSV header
    const headers = ['Title', 'Topic', 'Difficulty', 'Status', 'Link', 'Notes', 'DateSolved', 'CreatedAt'];
    const rows = problems.map(p => [
      (p.title || '').replace(/"/g, '""'),
      p.topic || '',
      p.difficulty || '',
      p.status || '',
      p.link || '',
      (p.notes || '').replace(/"/g, '""'),
      p.dateSolved ? new Date(p.dateSolved).toISOString() : '',
      p.createdAt ? new Date(p.createdAt).toISOString() : ''
    ]);

    const csv = [headers.join(','), ...rows.map(r => r.map(col => `"${col}"`).join(','))].join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="algovault_problems_${req.user.id}.csv"`);
    res.status(200).send(csv);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
