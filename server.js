const express = require("express");
const cors = require("cors");

const app = express();

// CORS
app.use(cors({
  origin: "http://localhost:8080"
}));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Importar Sequelize
const db = require("./app/models");

// Sincronizar BD
db.sequelize.authenticate()
  .then(() => console.log("✔ Conectado correctamente a MySQL"))
  .then(() => db.sequelize.sync())
  .then(() => console.log("✔ Base de datos sincronizada"))
  .catch(err => {
    console.error("❌ Error conectando a MySQL:", err.message);
  });

// Ruta simple
app.get("/", (req, res) => {
  res.json({ message: "API funcionando correctamente" });
});

// Rutas de Tutorials
require("./app/routes/tutorial.routes")(app);

// Puerto
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`✔ Servidor corriendo en puerto ${PORT}`);
});
