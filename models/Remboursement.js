
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Remboursement = sequelize.define('Remboursement', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  dossierId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true
  },
  montant: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  reference: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  dateRemboursement: {
    type: DataTypes.DATE,
    allowNull: false
  }
});

module.exports = Remboursement;
