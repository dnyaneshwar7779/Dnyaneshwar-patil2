import axios from 'axios';

async function testApi() {
    try {
        const { data } = await axios.get('http://localhost:5000/api/hotels');
        console.log('Hotels:', JSON.stringify(data.map(h => h.name), null, 2));
    } catch (error) {
        console.error('API Error:', error.message);
    }
}

testApi();
