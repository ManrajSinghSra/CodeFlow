import {validationResult} from 'express-validator'
import { Project } from '../models/project.js'
export const create=async(req,res)=>{

    try {
        if(!req.body){
            throw new Error("Request Body cannot be empty")
        }
        const error=validationResult(req)
    
        if(!error.isEmpty){
            return res.status(400).json({error:error.array()})
        }  

    const {name,technologies,description}=req.body
    if(!name){
        throw new Error("Name Cannot be NULL")
    }

    const user=req.user
    if(!user){
        throw new Error("There should be no Project is there is no user")
    } 


    const ifExist=await Project.findOne({name})

    if(ifExist){
        throw new Error("Project already exists")
    }
    const newProject=await Project.create({name,description,technologies,users:user})
     
    res.status(200).json({data:newProject})
        
    } catch (error) {
        res.status(400).json({error:error.message})
    }


}

export const allProjects=async(req,res)=>{
    try {
        const {_id}=req.user

        const data=await Project.find({users:_id}).populate("users",["fullName.firstName"])

        if(data.length===0){
            return res.json({data:"No Projects"})
        }
        res.status(200).json({data})
    } catch (error) {
        res.status(400).json({error:error.message})
    }
}