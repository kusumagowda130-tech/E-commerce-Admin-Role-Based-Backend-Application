const mongoose=require('mongoose');

const userschema=new mongoose.Schema({
name:{type:String,required:true},
email:{type:String,required:true,unique:true},
phone:{type:Number,required:true,unique:true},
gender:{type:String,required:true},
address:{type:String,required:true},
profilepic:{type:String},
password:{type:String,required:true},
});
module.exports=mongoose.model('user',userschema)