import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

console.log("Token length:", process.env.ACCESS_TOKEN?.length);

axios.post(`${process.env.BASE_URL}/logs`, {
    stack: "backend",
    level: "info",
    package: "test",
    message: "Debug token test"
}, {
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.ACCESS_TOKEN}`
    }
})
.then(res => console.log("✅ Success:", res.data))
.catch(err => {
    console.log("❌ Status:", err.response?.status);
    console.log("Error message:", err.response?.data || err.message);
});