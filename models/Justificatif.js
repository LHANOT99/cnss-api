
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Justificatif = sequelize.define('Justificatif', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  type: {
    type: DataTypes.ENUM(
      'FEUILLE_SOINS',
      'FACTURE',
      'ORDONNANCE'
    ),
    allowNull: false
  },
  reference: {
    type: DataTypes.STRING,
    allowNull: false
  },
  dossierId: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
});

module.exports = Justificatif;
