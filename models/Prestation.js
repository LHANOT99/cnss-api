
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Prestation = sequelize.define('Prestation', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  code: {
    type: DataTypes.ENUM(
      'CONSULT',
      'ANALYSES',
      'MEDICAMENT'
    ),
    allowNull: false
  },
  libelle: {
    type: DataTypes.STRING,
    allowNull: false
  },
  montantPaye: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  dossierId: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
});

module.exports = Prestation;
