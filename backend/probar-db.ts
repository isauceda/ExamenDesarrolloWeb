import conexion from "./config/database";

async function probar() {
  try {
    const resultado = await conexion.query("SELECT current_database()");
    console.log("Base de datos conectada:", resultado.rows[0].current_database);
  } catch (error) {
    console.error("Error de conexión:", error);
  } finally {
    await conexion.end();
  }
}

probar();
