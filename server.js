const express = require('express');
const app = express();

app.use(express.json());

let workers = [];

app.get('/', (req, res) => {
  res.send('API funcionando');
});

app.post('/workers', (req, res) => {
  workers.push(req.body);
  res.json({ ok: true });
});

app.get('/workers', (req, res) => {
  res.json(workers);
});

app.listen(3001, () => console.log('Servidor listo'));
