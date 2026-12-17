
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const productos = [
  { id: 1, nombre: 'Laptop', categoria: 'Computadoras', marca: 'HP', valor: 15000 },
  { id: 2, nombre: 'Teclado', categoria: 'Accesorios', marca: 'Logitech', valor: 800 },
  { id: 3, nombre: 'Mouse', categoria: 'Accesorios', marca: 'Logitech', valor: 500 },
  { id: 4, nombre: 'Monitor', categoria: 'Computadoras', marca: 'Samsung', valor: 6500 },
  { id: 5, nombre: 'Celular', categoria: 'Telefonos', marca: 'Samsung', valor: 9000 },
  { id: 6, nombre: 'Tablet', categoria: 'Telefonos', marca: 'Apple', valor: 12000 }
];


app.get('/api/productos', (req, res) => {
  res.json(productos);
});


app.get('/api/productos/promedio-categoria', (req, res) => {
  const resultado = productos.reduce((grupos: any, producto) => {
    if (!grupos[producto.categoria]) {
      grupos[producto.categoria] = { total: 0, cantidad: 0 };
    }

    grupos[producto.categoria].total += producto.valor;
    grupos[producto.categoria].cantidad++;

    return grupos;
  }, {});

  const datos = Object.keys(resultado).map(categoria => ({
    categoria,
    promedio: resultado[categoria].total / resultado[categoria].cantidad
  }));

  res.json(datos);
});


app.get('/api/productos/cantidad-marca', (req, res) => {
  const resultado = productos.reduce((grupos: any, producto) => {
    grupos[producto.marca] = (grupos[producto.marca] || 0) + 1;
    return grupos;
  }, {});

  const datos = Object.keys(resultado).map(marca => ({
    marca,
    cantidad: resultado[marca]
  }));

  res.json(datos);
});


app.listen(PORT, () => {
  console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
