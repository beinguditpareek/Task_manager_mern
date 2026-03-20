const mongoose = require('mongoose')
require('dotenv').config()

 const connectDB = async ()=>{
    await mongoose.connect(process.env.MONGODB_URL)
    .then(()=>console.log("DataBase Connected Successfully"))
    .catch(()=>console.log("Error In DataBase Connection"))
}
 module.exports= connectDB