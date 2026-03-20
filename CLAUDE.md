# FlowgencyAI — Sistema de Captación de Leads

## ¿Qué es este proyecto?

Sistema web para captar leads (contactos interesados) de FlowgencyAI.
Diseñado para agencias de 3–12 personas que quieren escalar con IA.

## Cómo correr el proyecto

```bash
npm install
npm start
```

Luego abre: http://localhost:3000

## Estructura

```
public/         → Lo que ve el usuario (HTML, CSS, JS)
  index.html    → Landing page principal
  success.html  → Página de confirmación + kit de difusión
  styles.css    → Estilos con marca FlowgencyAI
  app.js        → Lógica del formulario y tracking UTM
admin/
  index.html    → Dashboard para ver los leads captados (solo local)
routes/
  leads.js      → API que guarda los leads
leads/
  leads.json    → Base de datos de leads (no subir a Git en producción)
server.js       → Servidor principal
```

## API

- `POST /api/leads` — Guarda un nuevo lead
- `GET /api/leads` — Lista todos los leads (solo desde localhost)

## Sistema de difusión

Los links de difusión usan parámetros UTM para rastrear origen:
- LinkedIn: `?utm_source=linkedin&utm_medium=post`
- Twitter/X: `?utm_source=twitter&utm_medium=post`
- WhatsApp: `?utm_source=whatsapp&utm_medium=direct`
- Email: `?utm_source=email&utm_medium=newsletter`

El kit de difusión con textos listos está en `/success.html` y en el admin.

## Marca

- Colores: Navy (#0D1F35), Flow Teal (#00C9A7), Off White (#F0F4F8)
- Tipografía: Inter (Google Fonts)
- Regla 60-30-10: 60% Navy · 30% Off White · 10% Teal

## Fases del proyecto

- [x] Fase 1: Landing page + formulario + almacenamiento + kit difusión
- [ ] Fase 2: Integración email automático (Resend/Mailchimp)
- [ ] Fase 3: CRM simple + segmentación de leads
- [ ] Fase 4: Analytics y optimización de conversión
