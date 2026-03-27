const mongoose=require("mongoose")

const connection=()=>{
    try{
    mongoose.connect(process.env.MONGODB_URL);
    console.log("Db Connected sucessfully..");
    }catch(error){
    console.log("Failed to connnect to db..🤣");
}
}
module.exports=connection;