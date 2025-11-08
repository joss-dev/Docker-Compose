const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(cors());

const port = 3001; 

// Configuración de la conexión a la base de datos
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Ruta de la API
app.get('/api/visits', async (req, res) => {
  try {
    
    const result = await pool.query(
      'UPDATE visits SET count = count + 1 WHERE id = 1 RETURNING count'
    );
    

    if (result.rows.length === 0) {

      console.error('La tabla "visits" no se inicializó correctamente.');
      return res.status(500).json({ error: 'Error: La tabla no está inicializada.' });
    }

    const newCount = result.rows[0].count;
    res.json({ message: `Esta página ha sido visitada ${newCount} veces.` });
  } catch (err) {
    console.error('Error en la consulta:', err.stack);
    res.status(500).json({ error: 'Error en el servidor', details: err.message });
  }
});

app.listen(port, () => {
  console.log(`Servidor backend escuchando en http://localhost:${port}`);
});