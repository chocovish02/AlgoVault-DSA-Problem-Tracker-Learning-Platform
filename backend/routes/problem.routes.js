const express = require('express');
const {
  getProblems,
  getProblem,
  createProblem,
  updateProblem,
  deleteProblem
} = require('../controllers/problem.controller');
const { searchProblems } = require('../controllers/problem.controller');

const router = express.Router();
const { protect } = require('../middleware/auth');

router.use(protect);

router.route('/')
  .get(getProblems)
  .post(createProblem);

router.route('/search')
  .get(searchProblems);

router.route('/:id')
  .get(getProblem)
  .put(updateProblem)
  .delete(deleteProblem);

module.exports = router;