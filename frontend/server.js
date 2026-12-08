const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Proxy route: forwards form submission from Express to Flask over Docker network
app.post('/submit', async (req, res) => {
  try {
 const baseUrl = process.env.BACKEND_URL || 'http://backend:5000';
        const response = await fetch(`${baseUrl}/submit`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(req.body)
        });
    const result = await response.json();
    res.status(response.status).json(result);
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Frontend running on http://0.0.0:${PORT}`);
});