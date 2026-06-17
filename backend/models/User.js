const mongoose = require('mongoose')

const UserSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    savedRecipies: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Recipie' }]
})

const UserModel = mongoose.model('users', UserSchema)
module.exports = UserModel;