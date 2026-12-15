
const Assure = require('./Assure');
const Dossier = require('./Dossier');
const Justificatif = require('./Justificatif');
const Prestation = require('./Prestation');
const Remboursement = require('./Remboursement');
const Notification = require('./Notification');

// Assure 1 ---- N Dossier
Assure.hasMany(Dossier, {
  foreignKey: 'assureId',
  onDelete: 'RESTRICT'
});

Dossier.belongsTo(Assure, {
  foreignKey: 'assureId'
});

// Dossier 1 ---- N Justificatif
Dossier.hasMany(Justificatif, {
  foreignKey: 'dossierId',
  onDelete: 'CASCADE'
});

Justificatif.belongsTo(Dossier, {
  foreignKey: 'dossierId'
});

// Dossier 1 ---- N Prestation
Dossier.hasMany(Prestation, {
  foreignKey: 'dossierId',
  onDelete: 'CASCADE'
});

Prestation.belongsTo(Dossier, {
  foreignKey: 'dossierId'
});

// Dossier 1 ---- 0..1 Remboursement
Dossier.hasOne(Remboursement, {
  foreignKey: 'dossierId',
  onDelete: 'RESTRICT'
});

Remboursement.belongsTo(Dossier, {
  foreignKey: 'dossierId'
});

// Dossier 1 ---- N Notification
Dossier.hasMany(Notification, {
  foreignKey: 'dossierId',
  onDelete: 'CASCADE'
});

Notification.belongsTo(Dossier, {
  foreignKey: 'dossierId'
});

module.exports = {
  Assure,
  Dossier,
  Justificatif,
  Prestation,
  Remboursement,
  Notification
};
