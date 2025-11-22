const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Ruta para obtener todos los productos
app.get('/api/products', (req, res) => {
  const productsPath = path.join(__dirname, 'products.json');
  const products = JSON.parse(fs.readFileSync(productsPath, 'utf8'));
  res.json(products);
});

// Ruta para enviar mensajes de contacto
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  console.log('Mensaje recibido:', { name, email, message });
  res.json({ success: true, message: 'Mensaje recibido correctamente' });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});