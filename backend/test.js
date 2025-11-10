const axios = require('axios');

const API_URL = 'http://localhost:5000/api';
let token = '';

const testAPI = async () => {
  try {
    console.log('Testing API endpoints...\n');

    // Test registration
    console.log('1. Testing user registration...');
    const registerRes = await axios.post(`${API_URL}/auth/register`, {
      email: 'test@example.com',
      password: 'password123'
    });
    token = registerRes.data.token;
    console.log('✓ Registration successful\n');

    // Test login
    console.log('2. Testing user login...');
    const loginRes = await axios.post(`${API_URL}/auth/login`, {
      email: 'test@example.com',
      password: 'password123'
    });
    console.log('✓ Login successful\n');

    // Test problem creation
    console.log('3. Testing problem creation...');
    const problemRes = await axios.post(
      `${API_URL}/problems`,
      {
        title: 'Two Sum',
        topic: 'Arrays',
        difficulty: 'Easy',
        link: 'https://leetcode.com/problems/two-sum',
        notes: 'Use a hash map to solve in O(n) time'
      },
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    const problemId = problemRes.data.data._id;
    console.log('✓ Problem created successfully\n');

    // Test problem retrieval
    console.log('4. Testing problem retrieval...');
    const getProblemsRes = await axios.get(`${API_URL}/problems`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✓ Problems retrieved successfully\n');

    // Test problem search
    console.log('5. Testing problem search...');
    const searchRes = await axios.get(
      `${API_URL}/problems/search?topic=Arrays&difficulty=Easy`,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    console.log('✓ Search successful\n');

    // Test stats
    console.log('6. Testing stats retrieval...');
    const statsRes = await axios.get(`${API_URL}/stats`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✓ Stats retrieved successfully\n');

    console.log('All tests passed successfully! 🎉');

  } catch (error) {
    console.error('Test failed:', error.response?.data || error.message);
  }
};

testAPI();