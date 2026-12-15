
const express = require('express');
const router = express.Router();

const assureController = require('../controllers/assureController');

// POST /api/assures
router.post('/', assureController.createAssure);

// GET /api/assures
router.get('/', assureController.getAllAssures);

// GET /api/assures/:id
router.get('/:id', assureController.getAssureById);

// PATCH /api/assures/:id
router.patch('/:id', assureController.updateAssure);

module.exports = router;
