const Response = require('../models/Response');

exports.saveResponse = async (req, res) => {
  try {
    const { surveyId, answer } = req.body;
    if (!surveyId || !answer) return res.status(400).json({ msg: 'Faltan datos' });
    const response = await Response.create({ surveyId, answer, userId: req.user?.id });
    res.status(201).json(response);
  } catch (err) {
    res.status(500).json({ msg: 'Error al guardar respuesta', error: err.message });
  }
};

exports.getResponses = async (req, res) => {
  try {
    const data = await Response.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ msg: 'Error al obtener respuestas', error: err.message });
  }
};
