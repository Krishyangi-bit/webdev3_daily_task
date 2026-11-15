const mongoose = require('mongoose');

async function connectDB(){
    try{
        // url of the database - mongodb://127.0.0.1:27017/<name of db to connect with>
        await mongoose.connect(DB_URL);  // this will return a promise
        console.log("MongoDB connected");
    }catch(err){
        console.log(err);
        process.exit(1);
    }
}

module.exports={
    connectDB
}