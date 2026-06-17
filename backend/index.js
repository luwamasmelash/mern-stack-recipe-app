const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const { userRouter }= require('./routes/auth')
const dotenv = require('dotenv')
const cookieParser = require('cookie-parser')
const recipieRouter = require('./routes/recipie')

dotenv.config()

const app = express()

app.use(cors({
    origin: ['http://localhost:5173'],
    methods: ['GET', 'POST', 'PATCH', 'PUT'],
    credentials: true
}))
app.use(cookieParser())
app.use(express.json())
app.use('/auth', userRouter)
app.use('/recipie', recipieRouter)



app.listen(5000, () => {
    mongoose.connect(process.env.MONGO_URI)
    console.log('DB connected successfully')
    console.log('Server started at port 5000')
})