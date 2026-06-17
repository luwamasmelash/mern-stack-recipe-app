const express = require('express')
const RecipieModel = require('../models/Recipie')
const UserModel = require('../models/User')

const router = express.Router()

router.post('/create-recipie', async (req, res) => {
    try {
        const { name, description, ingredients, imageUrl, userId } = req.body;

        const result = await RecipieModel.create({
            name,
            description,
            ingredients,
            imageUrl,
            userId
        });

        return res.status(201).json(result);

    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: 'Server error' });
    }
});

router.get('/recipies', (req, res) => {
    RecipieModel.find({})
    .then(recipies => {
        return res.json(recipies)
    }).catch(err => res.json(err))
})

router.get('/recipie-by-id/:id', (req, res) => {
    const id = req.params.id
    RecipieModel.findById({_id: id})
    .then(result => {
        res.json(result)
    }).catch(err => res.json(err))
})

router.get('/saved-recipies/:id', async (req, res) => {
    try {
        const user = await UserModel.findById(req.params.id)
        if (!user) {        }
        res.json(user.savedRecipies)
    } catch (err) {
        res.status(500).json(err)
    }
})

router.get('/user-saved-recipies/:id', async (req, res) => {
    const id = req.params.id;
    try {
        const user = await UserModel.findById({_id: id})
        const recipies = await RecipieModel.find({
            _id: { $in: user.savedRecipies }
        })
        res.status(201).json(recipies)
    } catch (err) {
        res.status(500).json(err)
    }
})

router.put('/', async (req, res) => {
    const recipe = await RecipieModel.findById({_id: req.body.recipieId})
    const user = await UserModel.findById({_id: req.body.userId})
    user.savedRecipies.push(recipe)
    user.save()
    return res.json({savedRecipies: user.savedRecipies})
})

module.exports = router