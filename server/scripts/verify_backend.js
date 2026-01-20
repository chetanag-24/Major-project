const axios = require('axios');

const API_URL = 'http://localhost:3001/api';
let token = '';

const testAuth = async () => {
    try {
        console.log('--- Testing Signup ---');
        const signupRes = await axios.post(`${API_URL}/auth/signup`, {
            name: 'Test User',
            email: `test${Date.now()}@example.com`,
            password: 'password123'
        });
        console.log('Signup Successful:', signupRes.data);
        token = signupRes.data.token;

        console.log('\n--- Testing Login ---');
        const loginRes = await axios.post(`${API_URL}/auth/login`, {
            email: signupRes.data.email,
            password: 'password123'
        });
        console.log('Login Successful:', loginRes.data);
    } catch (error) {
        console.error('Auth Error:', error.response ? error.response.data : error.message);
    }
};

const testReview = async () => {
    if (!token) {
        console.log('Skipping review test: No token');
        return;
    }

    try {
        console.log('\n--- Testing Create Review ---');
        const reviewRes = await axios.post(`${API_URL}/reviews`, {
            topic: 'Machine Learning in Healthcare',
            description: 'A brief overview'
        }, {
            headers: { Authorization: `Bearer ${token}` }
        });
        console.log('Create Review Successful:', reviewRes.data);

        console.log('\n--- Testing Get Reviews ---');
        const getReviewsRes = await axios.get(`${API_URL}/reviews`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        console.log('Get Reviews Successful:', getReviewsRes.data);

    } catch (error) {
        console.error('Review Error:', error.response ? error.response.data : error.message);
    }
};

const runTests = async () => {
    await testAuth();
    await testReview();
};

runTests();
