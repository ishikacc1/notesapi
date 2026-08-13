const moongose = require("mongoose");
async function connectDB() {
    try{
        await moongose.connect(process.env.MONGO_URI);
        console.log("connected  mongodb");
    }catch(error){
        console.log("error");
    }
}
module.exports = connectDB;
