const express = require('express');
const router = express.Router();
const controller = require('../controllers/surveysController');
const auth = require('../middleware/auth');

router.get('/', controller.getSurveys);
router.post('/', controller.createSurvey); // crear encuesta sin autenticación

module.exports = router;
