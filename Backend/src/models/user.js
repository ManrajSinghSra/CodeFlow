import mongoose from "mongoose";
import bcrypt from "bcrypt"
import jwt from  "jsonwebtoken"
const userSchema=new mongoose.Schema({
    fullName:{
        firstName:{
            type:String,
            required:true,
            trim:true,
            lowercase:true,
            minLength:[3,"First name cannot be of 3 characters"],
            maxLength:[30,"First name cannot exceed 30 characters"]
        },
        lastName:{
            type:String,    
            trim:true,
            lowercase:true,
             minLength:[3,"Last name cannot be of 3 characters"],
             maxLength:[30,"Last name cannot exceed 30 characters"]
        }
    },
    emailId:{
        type:String,
        unique:true,
        trim:true,
        required:true,
        minLength:[4,"EmailId cannot be that small"],
        maxLength: [254, "Email cannot exceed 254 characters"]
    },
    password:{
        type:String,
        minLength:[6,"Password cannot be that Short"],
       
    }
})


userSchema.statics.hashPassword=function(password){
    return bcrypt.hash(password,10);
}

userSchema.methods.getToken=function(){
    return jwt.sign({_id:this._id},process.env.SECRET,{expiresIn:"1d"})
}
userSchema.methods.verifyPassword=function(password){
    return bcrypt.compare(password,this.password);
}


export const User=mongoose.model("user",userSchema)

