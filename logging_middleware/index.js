import axios from 'axios';

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhbnViaGF2Z3VwdGFAbXBnaS5lZHUuaW4iLCJleHAiOjE3ODExNjkzMzIsImlhdCI6MTc4MTE2ODQzMiwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImRlYzQ5YTI4LTQzZDAtNDQ2Ny1iZmQ2LTY5ZGQ2ODkwNmY2OCIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImFudWJoYXYgZ3VwdGEiLCJzdWIiOiI3MTdjYTY0My03NzE1LTQ4YjItOTNjNy1kZDk3Y2NkMmMyNzkifSwiZW1haWwiOiJhbnViaGF2Z3VwdGFAbXBnaS5lZHUuaW4iLCJuYW1lIjoiYW51YmhhdiBndXB0YSIsInJvbGxObyI6IjIzMDA0NjAxMDAwMzYiLCJhY2Nlc3NDb2RlIjoiQkFWRFNoIiwiY2xpZW50SUQiOiI3MTdjYTY0My03NzE1LTQ4YjItOTNjNy1kZDk3Y2NkMmMyNzkifSwiY2xpZW50U2VjcmV0Ijoi c2FoZVlYUXN4ZlZWR0hYcCJ9.lDmC2mO4wthWN-SuItusXOorvNWCpKkN8gr4i0o1Rm8";
const BASE_URL = "http://4.224.186.213/evaluation-service";

const Log = async (stack, level, pkg, message) => {
    try {
        const payload = {
            stack: String(stack).toLowerCase(),
            level: String(level).toLowerCase(),
            package: String(pkg).toLowerCase(),
            message: String(message)
        };

        const response = await axios.post(`${BASE_URL}/logs`, payload, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${TOKEN}`
            }
        });

        console.log(`✅ Log Sent Successfully: [${level}] ${pkg} - ${message}`);
        return response.data;
    } catch (error) {
        console.error('❌ Log Failed:', error.response?.data || error.message);
    }
};

export default Log;