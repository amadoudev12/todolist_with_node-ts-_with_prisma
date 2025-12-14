import { type Request, type Response } from "express"
import { prisma } from "../lib/prisma.js"
const getTasksByIdUser = async (req:Request, res:Response)=>{
    try{
        const userId = req.user?.id
        if (!userId) {
            return res.status(403).json({ message: 'Utilisateur non authentifié' });
        }
        const Tasks = await prisma.task.findMany({
            where : {userId:userId}
        })
        return res.json({Tasks}).status(200)
    }catch(err){
        console.log(err);
        return res.json({message:"erreur au niveau de la recuperation",err})
    }
}
const createTask = async (req:Request, res:Response)=>{
    try{
        if(!req.body) {
            return res.json({message:'veuillez remplir les champs'}).status(404)
        }
        const userId = req.user?.id
        
        const {title, description,} =req.body
        if (!userId) {
            return res.status(403).json({ message: 'Utilisateur non authentifié' });
        }
        const newTask = await prisma.task.create({
            data:{
                title: title,
                description:description,
                userId:userId
            }
        })
        return res.json({message:'tache cree avec succes', newTask})
    }catch(err){
        console.log(err);
        return res.json({message:"erreur lors de l'ajout",err})
    }
}
export {createTask, getTasksByIdUser}