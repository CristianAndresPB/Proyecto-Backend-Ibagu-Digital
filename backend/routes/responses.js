const express = require('express');
const router = express.Router();
const controller = require('../controllers/responsesController');
const auth = require('../middleware/auth');

// Guardar y listar respuestas sin autenticación
router.post('/', controller.saveResponse);
router.get('/', controller.getResponses);

module.exports = router;
