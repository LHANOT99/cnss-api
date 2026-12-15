
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Dossier = sequelize.define('Dossier', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  numero: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  dateDepot: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  assureId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  statut: {
    type: DataTypes.ENUM(
      'DEPOSE',
      'COMPLEMENT_REQUIS',
      'EN_CONTROLE_MEDICAL',
      'VALIDE',
      'REJETE',
      'LIQUIDE',
      'REMBOURSE'
    ),
    allowNull: false,
    defaultValue: 'DEPOSE'
  },
  controleMedicalRequis: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  avisMedical: {
    type: DataTypes.ENUM('FAVORABLE', 'DEFAVORABLE'),
    allowNull: true
  },
  motif: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  montantLiquidation: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true
  }
});

module.exports = Dossier;
