module.exports = (sequelize, Sequelize) => {
  const Tutorial = sequelize.define("tutorial", {
    
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },

    title: {
      type: Sequelize.STRING(150),
      allowNull: false
    },

    description: {
      type: Sequelize.TEXT // mejor que STRING para descripciones largas
    },

    published: {
      type: Sequelize.BOOLEAN,
      defaultValue: false
    }

  }, {
    timestamps: true,  // createdAt / updatedAt
    tableName: "tutorials" // nombre fijo de tabla
  });

  return Tutorial;
};
