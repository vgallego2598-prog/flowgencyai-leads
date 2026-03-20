const express = require('express');
const fs = require('fs');
const path = require('path');
const { sendWelcomeEmail, sendAdminNotification } = require('../services/email');

const router = express.Router();
const LEADS_FILE = path.join(__dirname, '../leads/leads.json');

function readLeads() {
  if (!fs.existsSync(LEADS_FILE)) {
    fs.writeFileSync(LEADS_FILE, JSON.stringify([], null, 2));
  }
  const data = fs.readFileSync(LEADS_FILE, 'utf-8');
  return JSON.parse(data);
}

function writeLeads(leads) {
  fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2));
}

// POST /api/leads — Guardar nuevo lead
router.post('/', (req, res) => {
  const { fullName, email, utm_source, utm_medium, utm_campaign } = req.body;

  if (!fullName || !email) {
    return res.status(400).json({ error: 'Nombre y email son obligatorios.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'El email no tiene un formato válido.' });
  }

  const leads = readLeads();

  const alreadyExists = leads.find(l => l.email.toLowerCase() === email.toLowerCase());
  if (alreadyExists) {
    return res.status(409).json({ error: 'Este email ya está registrado.' });
  }

  const newLead = {
    id: Date.now(),
    fullName: fullName.trim(),
    email: email.toLowerCase().trim(),
    source: {
      utm_source: utm_source || 'direct',
      utm_medium: utm_medium || 'none',
      utm_campaign: utm_campaign || 'none',
    },
    createdAt: new Date().toISOString(),
  };

  leads.push(newLead);
  writeLeads(leads);

  console.log(`[LEAD] ${newLead.fullName} — ${newLead.email} — origen: ${newLead.source.utm_source}`);

  // Responder inmediatamente sin esperar los emails
  res.status(201).json({ message: 'Lead guardado correctamente.', id: newLead.id });

  // Enviar emails en paralelo (no bloqueante)
  Promise.all([
    sendWelcomeEmail({ fullName: newLead.fullName, email: newLead.email }),
    sendAdminNotification({ fullName: newLead.fullName, email: newLead.email, source: newLead.source }),
  ]).then(() => {
    console.log(`[EMAIL] Enviados correctamente a ${newLead.email}`);
  }).catch((err) => {
    console.error(`[EMAIL ERROR] ${err.message}`);
  });
});

// GET /api/leads — Listar leads (solo desde localhost)
router.get('/', (req, res) => {
  const ip = req.ip || req.connection.remoteAddress;
  const isLocal = ip === '::1' || ip === '127.0.0.1' || ip === '::ffff:127.0.0.1';

  if (!isLocal) {
    return res.status(403).json({ error: 'Acceso no autorizado.' });
  }

  const leads = readLeads();
  res.json({
    total: leads.length,
    leads: leads.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
  });
});

module.exports = router;
