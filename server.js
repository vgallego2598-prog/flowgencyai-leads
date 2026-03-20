require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');

const leadsRouter = require('./routes/leads');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Rutas API
app.use('/api/leads', leadsRouter);

// Admin — solo accesible desde localhost
app.get('/admin', (req, res) => {
  const ip = req.ip || req.connection.remoteAddress;
  const isLocal = ip === '::1' || ip === '127.0.0.1' || ip === '::ffff:127.0.0.1';
  if (!isLocal) {
    return res.status(403).send('Acceso no autorizado.');
  }
  res.sendFile(path.join(__dirname, 'admin', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`\n🚀 FlowgencyAI Leads corriendo en http://localhost:${PORT}`);
  console.log(`📊 Admin dashboard: http://localhost:${PORT}/admin\n`);
});
