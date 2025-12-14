import { type Request, type Response} from 'express'
import bcrypt from 'bcrypt'
import type { user } from '../types/myTypes.js'
import {prisma} from '../lib/prisma.js'
import  Jwt  from 'jsonwebtoken'
const SecretKey = process.env.Ma_Cle_Secret
const createUser = async (req:Request, res:Response)=> {
    try{
        if(!req.body){
            return res.json({message:'veuillez entrez vos informations'}).status(404)
        }
        const userExit = await prisma.user.findUnique({
            where : {email: req.body.email}
        })
        if(userExit){
            return res.json({message:'vous avez deja un compte'})
        }
        const bodyUser : user = await req.body
        const saltRound: number = 10
        const passwordHash: string = await bcrypt.hash(bodyUser.password, saltRound)
        console.log('mot de passe hasher:', passwordHash)
        const user = await prisma.user.create({
            data: {
                firstname:bodyUser.firstname,
                lastname:bodyUser.lastname,
                email:bodyUser.email,
                password:passwordHash
            }
        })
        return res.json({message:'utilasteur creer avec success',user })
    }catch(err){
        console.log(err);
        return res.json({message:'erreur au niveau de ma creation',err})
    }
}
const login = async(req:Request, res:Response)=> {
    try{
        if(!req.body){
            return res.json({message:'veuillez entrez le login et le mot de passe'})
        }
        const {email, password} = await req.body
        const userFind = await prisma.user.findUnique({
            where : {email: email}
        })
        if(userFind){
            const match = await bcrypt.compare(password,userFind.password)
            if(!match){
                return res.json({message:'mot de passe incorrecte'}).status(401)
            }
            const token = Jwt.sign({
                id:userFind.id,
                firtname:userFind.firstname,
                lastname:userFind.lastname,
                email:userFind.email
            },SecretKey as string)
            return res.json({message:`bienvenue a vous M.${userFind.firstname}`,token})
        }
    }catch(err){

    }
}
export {createUser, login}