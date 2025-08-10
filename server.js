const express = require('express');
const connectDB = require('./config/db');
const livresRoutes = require('./routes/livres.routes');
const authRoutes = require('./routes/auth.routes');
const cors = require('cors');
const dotenv = require('dotenv');
const helmet = require('helmet');
const path = require('path');

// 
const app = express();
// Initialiser dotenv pour charger les variables d'environnement

dotenv.config();
// Connexion à la base de données
connectDB();
const PORT = process.env.PORT || 3001;

app.use(helmet())
app.use(cors())
// Middleware pour transformer le corps des requêtes en JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir les uploads de fichiers
app.use('/uploads', express.static('uploads'));

// Juste avant app.listen()
app.get('/api/test', (req, res) => {
  res.send("API Bibliotheque fonctionne !");
});

// Routes pour les livres

app.use('/api/livres', livresRoutes);
app.use('/api/auth', authRoutes);



// Démarrer le serveur

app.listen(PORT, () => {
    console.log(`Le serveur est lancé sur le port http://localhost:${PORT}`);
})

