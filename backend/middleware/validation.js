const validateProblem = (req, res, next) => {
  const { title, topic, difficulty, link } = req.body;

  const errors = [];

  if (!title) {
    errors.push('Title is required');
  }

  if (!topic) {
    errors.push('Topic is required');
  } else if (!['Arrays', 'Strings', 'LinkedList', 'Stack', 'Queue', 'Tree', 'Graph', 
               'Dynamic Programming', 'Recursion', 'Sorting', 'Searching', 'Other'].includes(topic)) {
    errors.push('Invalid topic');
  }

  if (!difficulty) {
    errors.push('Difficulty is required');
  } else if (!['Easy', 'Medium', 'Hard'].includes(difficulty)) {
    errors.push('Invalid difficulty level');
  }

  if (!link) {
    errors.push('Problem link is required');
  } else {
    try {
      new URL(link);
    } catch (err) {
      errors.push('Invalid problem link URL');
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      errors
    });
  }

  next();
};

const validateAuth = (req, res, next) => {
  const { email, password } = req.body;

  const errors = [];

  if (!email) {
    errors.push('Email is required');
  } else if (!/^[a-zA-Z0-9.+_-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
    errors.push('Invalid email format');
  }

  if (!password) {
    errors.push('Password is required');
  } else if (password.length < 6) {
    errors.push('Password must be at least 6 characters long');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      errors
    });
  }

  next();
};

module.exports = {
  validateProblem,
  validateAuth
};