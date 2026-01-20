const axios = require('axios');

const API_URL = 'http://localhost:3001/api';

const run = async () => {
    try {
        // 1. Signup/Login
        const email = `test${Date.now()}@status.com`;
        await axios.post(`${API_URL}/auth/signup`, {
            name: 'Status Tester',
            email: email,
            password: 'password123'
        });
        const loginRes = await axios.post(`${API_URL}/auth/login`, {
            email: email,
            password: 'password123'
        });
        const token = loginRes.data.token;
        console.log('Logged in.');

        // 2. Create Review
        const res = await axios.post(`${API_URL}/reviews`, {
            topic: 'Status Endpoint Test',
            description: 'Testing if status endpoint works'
        }, {
            headers: { Authorization: `Bearer ${token}` }
        });
        const reviewId = res.data._id;
        console.log(`Review created: ${reviewId}`);

        // 3. Poll Status
        console.log('Polling status...');
        for (let i = 0; i < 5; i++) {
            const statusRes = await axios.get(`${API_URL}/reviews/${reviewId}/status`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            console.log(`Poll ${i + 1}: Status=${statusRes.data.status}, Agent=${statusRes.data.currentAgent}`);
            await new Promise(r => setTimeout(r, 1000));
        }

    } catch (error) {
        console.error('Error:', error.response ? error.response.data : error.message);
    }
};

run();
