// controller/livres.controller.js - gestion des livres
const Livre = require('../models/Livres.model');

// Ajouter un livre
exports.createLivre = async (req, res) => {
  try {
    const data = req.body;
    if (req.file) data.couverture = `/uploads/${req.file.filename}`;
    const livre = new Livre(data);
    await livre.save();
    res.status(201).json(livre);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur création livre' });
  }
};

// Lister les livres avec pagination et recherche
exports.getAllLivres = async (req, res) => {
  try {
    let { page = 1, limit = 10, sort = '-createdAt', search } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);

    const filter = {};
    if (search) {
      filter.$or = [
        { titre: new RegExp(search, 'i') },
        { auteur: new RegExp(search, 'i') }
      ];
    }

    const total = await Livre.countDocuments(filter);
    const livres = await Livre.find(filter)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({ total, page, limit, livres });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur lors de la récupération des livres' });
  }
};

// Récupérer un livre par ID
exports.getLivreById = async (req, res) => {
  try {
    const livre = await Livre.findById(req.params.id);
    if (!livre) return res.status(404).json({ message: 'Livre non trouvé' });
    res.json(livre);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// Rechercher par titre exact
exports.getLivreByTitle = async (req, res) => {
  try {
    const titre = req.params.titre;
    const livre = await Livre.findOne({ titre: new RegExp(`^${titre}$`, 'i') });
    if (!livre) return res.status(404).json({ message: 'Livre non trouvé' });
    res.json(livre);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// Rechercher par auteur
exports.getLivreByAuteur = async (req, res) => {
  try {
    const auteur = req.params.auteur;
    const livres = await Livre.find({ auteur: new RegExp(auteur, 'i') });
    res.json(livres);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// Mettre à jour un livre
exports.updateLivre = async (req, res) => {
  try {
    const updates = req.body;
    if (req.file) updates.couverture = `/uploads/${req.file.filename}`;
    const livre = await Livre.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!livre) return res.status(404).json({ message: 'Livre non trouvé' });
    res.json(livre);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur mise à jour' });
  }
};

// Supprimer un livre
exports.deleteLivre = async (req, res) => {
  try {
    const livre = await Livre.findByIdAndDelete(req.params.id);
    if (!livre) return res.status(404).json({ message: 'Livre non trouvé' });
    res.json({ message: 'Livre supprimé' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur suppression' });
  }
};
