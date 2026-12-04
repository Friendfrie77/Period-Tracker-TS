import type {localBodyType} from "./controllers.type.js"
import jwt from 'jsonwebtoken';
import { Response, Request } from "express";
import {secret} from "../utils/checkSecret.js"

const localAccount = async (req:Request, res:Response):Promise<void> => {
    try{
        // res.status(500).json({message:"Server has encountered an error"})
        res.status(200).json({token:jwt.sign((Math.random().toString), secret)})
    }catch(err){
        res.status(500).json({message:"Server has encountered an error"})
    }
}

export default {localAccount}