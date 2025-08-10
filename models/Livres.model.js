const mongoose = require('mongoose');

const livreSchema = new mongoose.Schema({
    titre: {
        type: String,
        required: true,
        trim: true
    }, 
    auteur: {
        type: String,
        required: true
    },
    resume: {
        type: String,
        default: ''
    },
    anneePublication: {
        type: Number,
        required: true
    },
    couverture: {
        type: String,
        required: true
    }
    
}, {
        timestamps: true
    });

module.exports = mongoose.model('Livre', livreSchema);