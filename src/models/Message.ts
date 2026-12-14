import mongoose, { Document, Schema } from 'mongoose';

export interface IMessage {
    text: string;
    sender: string;
    createdAt?: Date;
}

export interface IMessageModel extends IMessage, Document {}

const MessageSchema: Schema = new Schema(
    {
        text: { type: String, required: true, trim: true },
        sender: { type: String, required: true, trim: true },
        createdAt: { type: Date, default: Date.now }
    },
    {
        versionKey: false
    }
);

export default mongoose.model<IMessageModel>('Message', MessageSchema);
