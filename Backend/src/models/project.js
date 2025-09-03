import mongoose from "mongoose"

const projectSchema=new mongoose.Schema({
    name:{
        type:String,
        trim:true,
        required:true,
        unique:true,
        lowercase:true,

    },
    users:[
       { 
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
       }
    ]
})

export const Project=mongoose.model("project",projectSchema)