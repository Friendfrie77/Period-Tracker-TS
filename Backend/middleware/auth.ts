import jwt , {JwtPayload}  from "jsonwebtoken"
import { Request, Response, NextFunction  } from 'express';
import secret from "../utils/checkSecret.js"


const veriftyToken = async (req: Request, res: Response, next : NextFunction) =>{
    try{
        let token = req.header('Authorization');
        if(!token){
            return res.status(401).json({message:'Access Denied'});
        }
        if(token.startsWith("Bearer ")){
            token = token.slice(7, token.length).trimStart()
        }
        const verified = jwt.verify(token, secret) as JwtPayload
        req.userId = verified.id;
        next();
    }catch(error){
        res.status(500).json({error : "Something went wrong"})
    }
}

export default veriftyToken