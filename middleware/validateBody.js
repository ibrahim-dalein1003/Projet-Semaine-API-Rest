// middleware/validateBody.js - validation Joi
module.exports = (schema) => (req, res, next) => {

  if (!req.body) {
    return res.status(400).json({ message: 'Requête invalide' });
  }
  const { error } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    const details = error.details.map(d => d.message);
    return res.status(400).json({ message: 'Validation échouée', details });
  }
  next();
};
