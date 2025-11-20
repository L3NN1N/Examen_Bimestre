const db = require("../models");
const Tutorial = db.tutorials;
const Op = db.Sequelize.Op;

// Crear un nuevo Tutorial
exports.create = (req, res) => {
  // Validación
  if (!req.body.title) {
    return res.status(400).send({
      message: "El título no puede estar vacío!"
    });
  }

  // Datos del tutorial
  const tutorial = {
    title: req.body.title,
    description: req.body.description || "",
    published: req.body.published === true
  };

  Tutorial.create(tutorial)
    .then(data => res.send(data))
    .catch(err => {
      console.error("Error al crear Tutorial:", err);
      res.status(500).send({
        message: err.message || "Ocurrió un error creando el Tutorial."
      });
    });
};

// Obtener todos los Tutorials
exports.findAll = (req, res) => {
  const title = req.query.title;
  const condition = title ? { title: { [Op.like]: `%${title}%` } } : undefined;

  Tutorial.findAll({ where: condition })
    .then(data => res.send(data))
    .catch(err => {
      console.error("Error al obtener Tutorials:", err);
      res.status(500).send({
        message: err.message || "Error al obtener los Tutorials."
      });
    });
};

// Obtener un solo Tutorial por id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Tutorial.findByPk(id)
    .then(data => {
      if (!data) {
        return res.status(404).send({
          message: `No se encontró el Tutorial con id=${id}`
        });
      }
      res.send(data);
    })
    .catch(err => {
      console.error("Error obteniendo Tutorial:", err);
      res.status(500).send({
        message: "Error obteniendo Tutorial con id=" + id
      });
    });
};

// Actualizar Tutorial
exports.update = (req, res) => {
  const id = req.params.id;

  Tutorial.update(req.body, { where: { id } })
    .then(([num]) => {
      if (num === 1) {
        res.send({
          message: "Tutorial actualizado correctamente."
        });
      } else {
        res.status(404).send({
          message: `No se pudo actualizar el Tutorial con id=${id}.`
        });
      }
    })
    .catch(err => {
      console.error("Error actualizando Tutorial:", err);
      res.status(500).send({
        message: "Error actualizando Tutorial con id=" + id
      });
    });
};

// Eliminar Tutorial por id
exports.delete = (req, res) => {
  const id = req.params.id;

  Tutorial.destroy({ where: { id } })
    .then(num => {
      if (num === 1) {
        res.send({
          message: "Tutorial eliminado correctamente."
        });
      } else {
        res.status(404).send({
          message: `No se pudo eliminar el Tutorial con id=${id}.`
        });
      }
    })
    .catch(err => {
      console.error("Error eliminando Tutorial:", err);
      res.status(500).send({
        message: "Error eliminando Tutorial con id=" + id
      });
    });
};

// Eliminar todos los Tutorials
exports.deleteAll = (req, res) => {
  Tutorial.destroy({ where: {}, truncate: false })
    .then(nums => {
      res.send({
        message: `${nums} Tutorial(es) eliminados correctamente.`
      });
    })
    .catch(err => {
      console.error("Error eliminando todos los Tutorials:", err);
      res.status(500).send({
        message: err.message || "Error eliminando todos los Tutorials."
      });
    });
};

// Obtener todos los publicados
exports.findAllPublished = (req, res) => {
  Tutorial.findAll({ where: { published: true } })
    .then(data => res.send(data))
    .catch(err => {
      console.error("Error obteniendo Tutorials publicados:", err);
      res.status(500).send({
        message: err.message || "Error obteniendo Tutorials publicados."
      });
    });
};
