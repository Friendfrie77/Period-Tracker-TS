import user from "../mongoose-schmea/User.js";
import { Request, Response } from 'express';
import checkUserRole from "../utils/checkUserRole.js";

const updatePeriod = async(req: Request, res: Response) =>{
    const id = req.userId
    const {periodArray} = req.body;
    const user = await checkUserRole.findUser('User', id)
    if(!user){
        res.status(500).json({message:"Server has encountered an error"})
    }else{
        user.previousPeriod = periodArray
        await user.save()
        const userSavedPeriods = user.previousPeriod
        return res.status(201).json({message:"Periods saved!", periods: userSavedPeriods })
    }
}

const emailNotification = async(req: Request, res: Response) =>{
    const id = req.userId
    const {emailNotifications} = req.body;
    const selectedUser = await user.findById(id)
    if(!selectedUser){
        res.status(500).json({error: 'Server has encountered an error'})
    }else{
        selectedUser.emailNotification = !emailNotifications;
        await selectedUser.save();
        const message = emailNotifications ? 'You will now get an email when your period is near.' : 'You are no longer getting emails when your period is near.'
        res.status(201).json({message: message, emailNotifications})
    }
}

const textNotification = async(req: Request, res: Response) =>{
    const id = req.userId
    const {userNumber, notifications} = req.body;
    const selectedUser = await user.findById(id);
    if(!selectedUser){
        res.status(500).json({error: 'Server has encountered an error'})
    }else{
        selectedUser.textNotification = !notifications
        if(notifications){
            selectedUser.number = userNumber
        }else{
            selectedUser.number = null;
        }
        await selectedUser.save();
        const message = notifications ? 'You will now get text notifications when your period is near.' : 'You are no longer getting text notifications when your period is near.'
        res.status(201).json({message: message, notifications})
    }
}

export default {updatePeriod, emailNotification, textNotification}