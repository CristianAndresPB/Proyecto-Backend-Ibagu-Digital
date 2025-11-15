const Survey = require('../models/Survey');

exports.getSurveys = async (req, res) => {
  try {
    const surveys = await Survey.find();
    res.json(surveys);
  } catch (err) {
    res.status(500).json({ msg: 'Error al obtener encuestas', error: err.message });
  }
};

exports.createSurvey = async (req, res) => {
  try {
    const { question, options } = req.body;
    if (!question) return res.status(400).json({ msg: 'Pregunta requerida' });
    const survey = await Survey.create({ question, options, createdBy: req.user?.id });
    res.status(201).json(survey);
  } catch (err) {
    res.status(500).json({ msg: 'Error al crear encuesta', error: err.message });
  }
};
