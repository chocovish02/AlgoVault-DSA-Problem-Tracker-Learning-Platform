const axios = require('axios');

const API_BASE = 'http://127.0.0.1:5000/api';
let token = null;

const api = axios.create({ baseURL: API_BASE });
api.interceptors.request.use((config) => {
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

const test = async () => {
  try {
    const ts = Math.floor(Date.now() / 1000);
    const email = `test_${ts}@example.com`;
    const password = 'TestPass1';

    console.log('\nTesting with user:', email);

    // 1. Register
    console.log('\n1. Testing registration...');
    const registerRes = await api.post('/auth/register', { email, password });
    console.log('Register response:', registerRes.data);
    token = registerRes.data.token;

    // 2. Login
    console.log('\n2. Testing login...');
    const loginRes = await api.post('/auth/login', { email, password });
    console.log('Login response:', loginRes.data);
    token = loginRes.data.token;

    // 3. Create problem
    console.log('\n3. Creating test problem...');
    const problem = {
      title: 'Two Sum',
      topic: 'Arrays',
      difficulty: 'Easy',
      link: 'https://leetcode.com/problems/two-sum',
      notes: 'Use hash map for O(n) solution'
    };
    const createRes = await api.post('/problems', problem);
    console.log('Create response:', createRes.data);
    const problemId = createRes.data.data._id;

    // 4. Get problem list
    console.log('\n4. Getting problems list...');
    const listRes = await api.get('/problems');
    console.log('List count:', listRes.data.count);

    // 5. Update problem (mark as solved)
    console.log('\n5. Updating problem (marking as solved)...');
    const updateRes = await api.put(`/problems/${problemId}`, {
      ...problem,
      status: 'Solved',
      dateSolved: new Date().toISOString()
    });
    console.log('Update response:', updateRes.data);

    // 6. Search problems
    console.log('\n6. Testing problem search...');
    const searchRes = await api.get('/problems/search', {
      params: { query: 'sum', topic: 'Arrays', difficulty: 'Easy' }
    });
    console.log('Search results:', searchRes.data);

    // 7. Get stats
    console.log('\n7. Getting stats...');
    const statsRes = await api.get('/stats');
    console.log('Stats:', statsRes.data);

    // 8. Export CSV
    console.log('\n8. Testing CSV export...');
    const exportRes = await api.get('/export', { responseType: 'text' });
    const fs = require('fs');
    await fs.promises.writeFile(__dirname + '/test_export.csv', exportRes.data);
    console.log('CSV exported to', __dirname + '/test_export.csv');

    // 9. Delete problem
    console.log('\n9. Deleting test problem...');
    const deleteRes = await api.delete(`/problems/${problemId}`);
    console.log('Delete response:', deleteRes.data);

    console.log('\n✅ All tests passed!');
    return true;
  } catch (err) {
    console.error('\n❌ Test failed:', err.response ? err.response.data : err.message);
    return false;
  }
};

// Run tests
test().then(success => process.exit(success ? 0 : 1));
