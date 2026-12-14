import Message, { IMessage } from '../models/Message';

export const createMessage = (data: IMessage) => {
    const message = new Message(data);
    return message.save();
};

export const getAllMessages = () => {
    return Message.find().sort({ createdAt: 1 });
};

export default {
    createMessage,
    getAllMessages
};
