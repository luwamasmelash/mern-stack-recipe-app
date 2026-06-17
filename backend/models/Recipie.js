const mongoose = require('mongoose')

const RecipeSchema = mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String },
    ingredients: { type: String },
    imageUrl: { type: String },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    }
})

const RecipieModel = mongoose.model('recipie', RecipeSchema)
module.exports = RecipieModel