import axios from 'axios';

const payload = {
  "email": "anubhavgupta@mpgi.edu.in",
  "name": "anubhav gupta",
  "rollNo": "2300460100036",
  "accessCode": "BAVDSh",
  "clientID": "717ca643-7715-48b2-93c7-dd97ccd2c279",
  "clientSecret": "saheYXQsxfZVGHXp"
};

axios.post('http://4.224.186.213/evaluation-service/auth', payload, {
  headers: { 'Content-Type': 'application/json' }
})
.then(res => {
  console.log("✅ New Token Received!");
  console.log(res.data.access_token);
})
.catch(err => console.error("❌ Auth Error:", err.response?.data || err.message));