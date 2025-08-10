// routes/livres.routes.js - gestion des livres
const express = require('express');
const router = express.Router();
const livresController = require('../controller/livres.controller');
const validateObjectId = require('../middleware/validateObjectId');
const upload = require('../middleware/upload');
const auth = require('../middleware/auth');

// Routes publiques
router.get('/', livresController.getAllLivres);
router.get('/titre/:titre', livresController.getLivreByTitle);
router.get('/auteur/:auteur', livresController.getLivreByAuteur);
router.get('/:id', validateObjectId, livresController.getLivreById);

// Routes protégées
router.post('/', auth, upload.single('couverture'), livresController.createLivre);
router.put('/:id', auth, validateObjectId, upload.single('couverture'), livresController.updateLivre);
router.delete('/:id', auth, validateObjectId, livresController.deleteLivre);

module.exports = router;
