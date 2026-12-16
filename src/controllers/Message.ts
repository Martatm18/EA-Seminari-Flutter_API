import { NextFunction, Request, Response } from 'express';
import MessageService from '../services/MessageServices';

const createMessage = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const message = await MessageService.createMessage(req.body);
        res.status(201).json({ message });
    } catch (error) {
        next(error);
    }
};

const readAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const messages = await MessageService.getAllMessages();
        res.status(200).json({ messages });
    } catch (error) {
        next(error);
    }
};

export default { createMessage, readAll };
