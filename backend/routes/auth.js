const express = require('express')
const UserModel = require('../models/User')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const cookieParser = require('cookie-parser')

const router = express.Router()

router.post('/register', async (req, res) => {
    const { username, password } = req.body
    const user = await UserModel.findOne({username})
    
    if(user) {
        return res.status(400).json({ message: 'User already exist' })
    }
    const hashedPassword = await bcrypt.hash(password, 10)
    const newUser = await new UserModel({ username, password: hashedPassword })
    await newUser.save()
    return res.status(201).json({message: 'User created successfully'})
})

router.post('/login', async (req, res) => {
    const {username, password} = req.body;
    const user = await UserModel.findOne({username})
    if(!user) {
        return res.status(401).json({ message: 'Invalid Password' })
    }
    const validPassword = await bcrypt.compare(password, user.password)
    if(!validPassword) {
        return res.status(401).json({ message: 'Invalid Password' })
    }
    const token = jwt.sign({id: user._id}, 'secret')
    res.cookie('token', token)
    return res.status(200).json({ message: 'User logged in successfully', id: user._id})
})

router.get('/logout', (req, res) => {
    res.clearCookie('token')
    res.json({ message: 'Success' })
})



module.exports = { userRouter: router }