const mongoose = require('mongoose')

async function connectDB() {
    await mongoose.connect("mongodb+srv://aqsakhattak632_db_user:nicL6rgnTlFOf0va@backend-01.6uvajuc.mongodb.net/halley")

    console.log("connected to DB");
    
}

module.exports = connectDB  // connectDB ko export krengy taky hum esy server.js ke andr call krskhy