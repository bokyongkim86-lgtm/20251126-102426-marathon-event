const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Store registrations in memory
let registrations = [];

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/api/register', (req, res) => {
  const { name, email, phone, category } = req.body;

  if (!name || !email || !category) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const registration = {
    id: registrations.length + 1,
    name,
    email,
    phone: phone || '',
    category,
    timestamp: new Date().toISOString()
  };

  registrations.push(registration);
  res.json({ success: true, registration });
});

app.get('/api/registrations', (req, res) => {
  res.json({ count: registrations.length, registrations });
});

app.listen(PORT, () => {
  console.log(`Marathon Event Server running on port ${PORT}`);
});
