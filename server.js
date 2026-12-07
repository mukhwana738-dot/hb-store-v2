const express = require('express');
const path = require('path');
const app = express();
app.use(express.json());
app.use(express.static('.'));
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', app: 'HB Live' });
});
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});
const PORT = process.env.PORT || 10000;
app.listen(PORT, '0.0.0.0', () => {
  console.log('HB Live on port ' + PORT);
});
