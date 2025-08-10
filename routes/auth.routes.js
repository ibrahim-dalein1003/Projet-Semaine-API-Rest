// routes/auth.routes.js - Authentification
const express = require('express');
const router = express.Router();
const userController = require('../controller/user.controller');
const validateBody = require('../middleware/validateBody');
const Joi = require('joi');
const auth = require('../middleware/auth');

const registerSchema = Joi.object({
  nom: Joi.string().min(2).required(),
  prenom: Joi.string().min(2).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
  role: Joi.string().valid('admin', 'user').default('user')
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

router.post('/register', validateBody(registerSchema), userController.register);
router.post('/login', validateBody(loginSchema), userController.login);
router.get('/profile', auth, userController.getProfile);



module.exports = router;

