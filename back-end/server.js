const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(express.json());

// Serve static front-end
app.use('/', express.static(path.join(__dirname, '../front-end')));

// API: collection
app.get('/api/collection', (req, res) => {
  const dataPath = path.join(__dirname, 'data', 'collection.json');
  const json = fs.readFileSync(dataPath, 'utf8');
  res.type('json').send(json);
});

// API: contact (demo: scrie în fișier)
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  const entry = { name, email, message, ts: new Date().toISOString() };
  const logPath = path.join(__dirname, 'data', 'contacts.log');
  fs.appendFileSync(logPath, JSON.stringify(entry) + '\n');
  res.json({ ok: true, message: 'Mulțumim, mesajul a fost trimis.' });
});

// fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../front-end/index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Back-end running on http://localhost:${PORT}`));
