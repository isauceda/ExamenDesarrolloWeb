
import express from 'express';
import cors from 'cors';
import conexion from './config/database';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Obtener todos los productos
app.get('/api/productos', async (req, res) => {
  try {
    const resultado = await conexion.query(`
      SELECT *
      FROM "Productos"
      ORDER BY id
    `);

    res.json(resultado.rows);
  } catch (error) {
    console.error('Error al consultar productos:', error);

    res.status(500).json({
      mensaje: 'Error al consultar los productos'
    });
  }
});

// Obtener el precio promedio por categoría
app.get('/api/productos/promedio-categoria', async (req, res) => {
  try {
    const resultado = await conexion.query(`
      SELECT
        categoria,
        ROUND(AVG(precio)::numeric, 2) AS promedio
      FROM "Productos"
      WHERE categoria IS NOT NULL
      GROUP BY categoria
      ORDER BY categoria
    `);

    res.json(resultado.rows);
  } catch (error) {
    console.error('Error en promedio por categoria:', error);

    res.status(500).json({
      mensaje: 'Error al obtener el promedio por categoria'
    });
  }
});

// Obtener cantidad de productos por marca
// Los productos sin marca aparecerán como "Sin marca"
app.get('/api/productos/cantidad-marca', async (req, res) => {
  try {
    const resultado = await conexion.query(`
      SELECT
        COALESCE(NULLIF(TRIM(marca), ''), 'Sin marca') AS marca,
        COUNT(*) AS cantidad
      FROM "Productos"
      GROUP BY COALESCE(NULLIF(TRIM(marca), ''), 'Sin marca')
      ORDER BY marca
    `);

    res.json(resultado.rows);
  } catch (error) {
    console.error('Error en cantidad por marca:', error);

    res.status(500).json({
      mensaje: 'Error al obtener la cantidad por marca'
    });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor funcionando en http://localhost:${PORT}`);
});

