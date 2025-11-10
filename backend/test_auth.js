const axios = require('axios');

(async () => {
  try {
    const base = 'http://127.0.0.1:5000/api';
    const email = 'tester123@example.com';
    const password = 'TestPass1';

    console.log('Registering', email);
    try {
      const r = await axios.post(`${base}/auth/register`, { email, password });
      console.log('Register response:', r.data);
    } catch (err) {
      console.error('Register error:', err.response ? err.response.data : err.message);
      process.exit(1);
    }

  } catch (err) {
    console.error('Error in test:', err.response ? err.response.data : err.message);
    process.exit(1);
  }
})();