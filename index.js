require('dotenv').config(); // Load environment variables from .env file

const express = require('express');
const app = express();
const port = 3000;

// Jab koi browser pe localhost:3000 khole, toh ye dikhega
app.get('/', (req, res) => {
  res.send('<h1>Bhai, Backend Empire Shuru!</h1><p>Love tension se dhyan hato, ab paisa kamana hai.</p>');
});

app.get('/login', (req, res) => {
  res.send('<h2>Login Page</h2><p>Enter your credentials to login.</p>');
});

app.get('/motivation', (req, res) => {
  res.send('<h2>Motivation ka dose!</h2><p>“Success unhi ko milti hai jo apne kaam se pyaar karte hain.”</p>');
});

// Server ko start karna

app.listen(process.env.PORT, () => {
  console.log(`Server is LIVE at http://localhost:${port}`);
});