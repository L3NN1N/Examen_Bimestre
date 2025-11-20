const dbConfig = require("../config/db.config.js");

const Sequelize = require("sequelize");

// Conexión con Sequelize
const sequelize = new Sequelize(
  dbConfig.DB,
  dbConfig.USER,
  dbConfig.PASSWORD,
  {
    host: dbConfig.HOST,
    port: dbConfig.port, // puerto corregido
    dialect: dbConfig.dialect,
    logging: false, // desactivar logs de SQL (opcional)
    pool: {
      max: dbConfig.pool.max,
      min: dbConfig.pool.min,
      acquire: dbConfig.pool.acquire,
      idle: dbConfig.pool.idle
    }
  }
);

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Importar modelos
db.tutorials = require("./tutorial.model.js")(sequelize, Sequelize);

module.exports = db;
