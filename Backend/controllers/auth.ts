import user from "../mongoose-schmea/User.js";
import demoSchema from "../mongoose-schmea/Demo.js";
import jwt from 'jsonwebtoken';
import type {changePasswordReq} from "../types/auth.types.js";
import type {reqAuthBodyType} from "../types/types.js";
import { Request, Response } from 'express';
import {secret} from "../utils/checkSecret.js";
// import demo from "../mongoose-schmea/Demo.js";
//types for mongoose 
type User = typeof user;
type demo = typeof demoSchema
//Checks user role, returns the mongoose-schmea name needed for that role. 

//takes user provided email and password. checks for user in db. if user is found auths password and returns user info + jwt to allow for user to login. If no user found sends error.
const login = async (req: Request, res: Response) =>{
    const {email, password}: reqAuthBodyType = req.body;
    const loginUser = await user.findOne({email: email})
    if(!loginUser){
        return res.status(404).json({error: "User not found. Is email correct?"})
    }else{
        loginUser.authPassword(password, (err, same) =>{
            if (err){
                return res.status(500).json({error: "Authentication error"});
            }if (same){
                 const accessToken:string = jwt.sign({ id: loginUser._id}, secret)
                 return res.status(201).json({accessToken, user: loginUser.toJSON()})
            }
            return res.status(401).json({ error: "Incorrect password" })
        })
        
    }
}

const register = async (req: Request, res: Response)  =>{
    const {email, username, password} : reqAuthBodyType = req.body;
    const results = await user.exists({email: email})
    const isNewUser = true
    try{
        if(results){
            return res.status(401).json({error: "User already exists"})
        }else{
            const newUser = new user({
                email,
                username,
                password,
                role: "User",
            });
            const userID = {id: newUser._id};
            const accessToken:string = jwt.sign(userID, secret)
            await newUser.save();
            return res.status(201).json({newUser, accessToken, isNewUser})
        }
    }catch(err){
        console.log(err)
        return res.status(500).json({error:"Whoops something went wrong"})
    }
}

const deleteAccount = async(req: Request, res: Response)  =>{
    const id = req.userId
    try{
       const results = await user.findByIdAndDelete(id);
       if(!results){
        return res.status(404).json({error: "User not found"})
       }
        return res.status(201).json({message: "User deleted"})
    } catch(err){
        return res.status(500).json({error: "Whoops something went wrong!"})
    }
}

const changePassword = async(req: Request, res: Response)  =>{
    const id = req.userId
    const {oldPassword, newPassword} : changePasswordReq = req.body;
    const selectedUser = await user.findById(id)
    if(!selectedUser){
        return res.status(500).json("Whoops something went wrong!")
    }else{
        selectedUser.authPassword(oldPassword, (err,same)=>{
            if(err){
                return res.status(500).json("Whoops something went wrong!")
            }else if(same){
                const newHash = selectedUser.hashNewPass(newPassword)
                newHash.then((val) =>{
                    selectedUser.password = val
                    selectedUser.save()
                    return res.status(201).json({message: 'Password Changed!'})
                })
            }
            else{ 
                return res.status(401).json({ error: "Incorrect password" }) 
            }
        })
    }

}
export default {login, register, deleteAccount, changePassword}
