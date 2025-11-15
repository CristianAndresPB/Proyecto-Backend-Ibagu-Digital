const Response = require('../models/Response');
const Survey = require('../models/Survey');

// Retorna conteo por opción para una encuesta
exports.getSurveyResults = async (req, res) => {
  try {
    const { surveyId } = req.params;
    if (!surveyId) return res.status(400).json({ msg: 'surveyId es requerido' });
    const survey = await Survey.findById(surveyId);
    if (!survey) return res.status(404).json({ msg: 'Encuesta no encontrada' });
    const answers = await Response.find({ surveyId });
    const counts = {};
    survey.options.forEach(opt => counts[opt] = 0);
    answers.forEach(a => { if (counts.hasOwnProperty(a.answer)) counts[a.answer] += 1; });
    res.json({ survey: survey.question, counts, total: answers.length });
  } catch (err) {
    res.status(500).json({ msg: 'Error al obtener resultados', error: err.message });
  }
};

// Retorna resultados de todas las encuestas (resumen)
exports.getAllResults = async (req, res) => {
  try {
    const surveys = await Survey.find();
    const results = [];
    for (const s of surveys) {
      const answers = await Response.find({ surveyId: s._id.toString() });
      const counts = {};
      s.options.forEach(opt => counts[opt] = 0);
      answers.forEach(a => { if (counts.hasOwnProperty(a.answer)) counts[a.answer] += 1; });
      results.push({ surveyId: s._id, question: s.question, counts, total: answers.length });
    }
    res.json(results);
  } catch (err) {
    res.status(500).json({ msg: 'Error al obtener resultados', error: err.message });
  }
};
