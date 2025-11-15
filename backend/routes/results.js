const express = require('express');
const router = express.Router();
const controller = require('../controllers/resultsController');
const auth = require('../middleware/auth');

router.get('/survey/:surveyId', auth, controller.getSurveyResults);
router.get('/', auth, controller.getAllResults);

module.exports = router;
