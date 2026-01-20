const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');

const API_URL = 'http://localhost:3001/api';

const run = async () => {
    try {
        // 1. Signup to get user
        const email = `test${Date.now()}@example.com`;
        console.log(`Signing up as ${email}...`);
        try {
            await axios.post(`${API_URL}/auth/signup`, {
                name: 'Test User',
                email: email,
                password: 'password123'
            });
        } catch (e) {
            // ignore if exists
        }

        // 2. Login to get token
        console.log('Logging in...');
        const loginRes = await axios.post(`${API_URL}/auth/login`, {
            email: email,
            password: 'password123'
        });
        const token = loginRes.data.token;
        console.log('Got token.');

        // 3. Create Review with FormData
        const form = new FormData();
        form.append('topic', 'Test Topic via Script');
        form.append('description', 'Test Description');
        // Optional: append a dummy file if needed, but testing text fields first

        console.log('Sending multipart request...');
        const res = await axios.post(`${API_URL}/reviews`, form, {
            headers: {
                ...form.getHeaders(),
                Authorization: `Bearer ${token}`
            }
        });
        console.log('Success:', res.data);

    } catch (error) {
        console.error('Error:', error.response ? error.response.data : error.message);
    }
};

run();
