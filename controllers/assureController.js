
const { Assure } = require('../models');

// 1. Ajouter un assuré
exports.createAssure = async (req, res) => {
    try {
        const { immatriculation, nom, prenom, droitsOuverts } = req.body;

        if (!immatriculation || !nom || !prenom || droitsOuverts === undefined) {
            return res.status(400).json({
                message: 'Tous les champs sont obligatoires'
            });
        }

        const assure = await Assure.create({
            immatriculation,
            nom,
            prenom,
            droitsOuverts
        });

        res.status(201).json({
            message: 'Assuré créé avec succès',
            assure
        });

    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({
                message: 'Cette immatriculation existe déjà'
            });
        }

        res.status(500).json({
            message: 'Erreur lors de la création',
            error: error.message
        });
    }
};


// 2. Afficher tous les assurés
exports.getAllAssures = async (req, res) => {
    try {
        const assures = await Assure.findAll();

        res.status(200).json(assures);

    } catch (error) {
        res.status(500).json({
            message: 'Erreur lors de la récupération',
            error: error.message
        });
    }
};


// 3. Afficher un assuré par ID
exports.getAssureById = async (req, res) => {
    try {
        const assure = await Assure.findByPk(req.params.id);

        if (!assure) {
            return res.status(404).json({
                message: 'Assuré introuvable'
            });
        }

        res.status(200).json(assure);

    } catch (error) {
        res.status(500).json({
            message: 'Erreur lors de la recherche',
            error: error.message
        });
    }
};


// 4. Modifier un assuré
exports.updateAssure = async (req, res) => {
    try {
        const assure = await Assure.findByPk(req.params.id);

        if (!assure) {
            return res.status(404).json({
                message: 'Assuré introuvable'
            });
        }

        const { immatriculation, nom, prenom, droitsOuverts } = req.body;

        await assure.update({
            immatriculation,
            nom,
            prenom,
            droitsOuverts
        });

        res.status(200).json({
            message: 'Assuré modifié avec succès',
            assure
        });

    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({
                message: 'Cette immatriculation existe déjà'
            });
        }

        res.status(500).json({
            message: 'Erreur lors de la modification',
            error: error.message
        });
    }
};
