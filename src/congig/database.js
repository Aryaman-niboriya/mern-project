const mongoose = require("mongoose")

async function connectToDB(){
  try{ await  mongoose.connect(process.env.MONGO_URI)
   console.log("db is love")
}
catch (err){
    console.log(err)
}}


module.exports = connectToDB