const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

let videojuegos = [
  { id: 1, titulo: 'Hollow Knight', genero: 'Metroidvania', votos: 3 },
  { id: 2, titulo: 'Celeste', genero: 'Plataformas', votos: 5 }
];

app.get('/api/juegos', (req, res) => {
  res.json(videojuegos);
});

app.post('/api/juegos', (req, res) => {
  const nuevo = {
    id: Date.now(),
    titulo: req.body.titulo,
    genero: req.body.genero,
    votos: 0
  };
  videojuegos.push(nuevo);
  res.status(201).json(nuevo);
});

app.listen(PORT, () => {
  console.log('Servidor corriendo en http://localhost:' + PORT);
});