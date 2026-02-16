const mongoose = require("mongoose");


 async function connectDB(){

  await  mongoose.connect("mongodb+srv://yt:1994%40faysal@cluster0.1fuq26n.mongodb.net/project-1");

    console.log("Connected to DB");

 }

 module.exports = connectDB;