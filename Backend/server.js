const connectDB = require('./src/config/DBConnection')
const express = require('express')
const app = require('./app')
require('dotenv').config()

// const app = express()


connectDB()

app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port ${process.env.PORT}`)
})

