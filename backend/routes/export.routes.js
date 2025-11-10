const express = require('express');
const { exportCSV } = require('../controllers/export.controller');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/', exportCSV);

module.exports = router;
