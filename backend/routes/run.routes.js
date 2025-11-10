const express = require('express');
const router = express.Router();
const runController = require('../controllers/run.controller');

// POST /api/run
router.post('/', runController.runCode);

module.exports = router;
