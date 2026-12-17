
"use client";

import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Line, Pie } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend
);

interface PromedioCategoria {
  categoria: string;
  promedio: number;
}

interface CantidadMarca {
  marca: string;
  cantidad: number;
}

export default function Home() {
  const [promedios, setPromedios] = useState<PromedioCategoria[]>([]);
  const [marcas, setMarcas] = useState<CantidadMarca[]>([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    async function obtenerDatos() {
      try {
        const respuestaPromedios = await fetch(
          "http://localhost:5000/api/productos/promedio-categoria"
        );

        const respuestaMarcas = await fetch(
          "http://localhost:5000/api/productos/cantidad-marca"
        );

        if (!respuestaPromedios.ok || !respuestaMarcas.ok) {
          throw new Error("No se pudieron obtener los datos");
        }

        const datosPromedios = await respuestaPromedios.json();
        const datosMarcas = await respuestaMarcas.json();

        setPromedios(datosPromedios);
        setMarcas(datosMarcas);
      } catch (error) {
        console.error("Error al cargar los datos:", error);
      } finally {
        setCargando(false);
      }
    }

    obtenerDatos();
  }, []);

  const datosLinea = {
    labels: promedios.map((item) => item.categoria),
    datasets: [
      {
        label: "Promedio del valor",
        data: promedios.map((item) => item.promedio),
        borderColor: "#2563eb",
        backgroundColor: "#93c5fd",
        tension: 0.3,
      },
    ],
  };

  const datosPastel = {
    labels: marcas.map((item) => item.marca),
    datasets: [
      {
        label: "Cantidad de productos",
        data: marcas.map((item) => item.cantidad),
        backgroundColor: [
          "#2563eb",
          "#16a34a",
          "#f59e0b",
          "#9333ea",
        ],
      },
    ],
  };

  return (
    <main className="contenedor">
      <header className="encabezado">
        <h1>Dashboard de Productos</h1>
        <p>Visualización de información de productos</p>
      </header>

      {cargando ? (
        <p className="mensaje">Cargando gráficos...</p>
      ) : (
        <section className="graficos">
          <div className="tarjeta">
            <h2>Promedio del valor por categoría</h2>
            <Line data={datosLinea} />
          </div>

          <div className="tarjeta">
            <h2>Cantidad de productos por marca</h2>
            <Pie data={datosPastel} />
          </div>
        </section>
      )}
    </main>
  );
}

