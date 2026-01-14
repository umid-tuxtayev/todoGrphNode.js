import mongoose, { model } from "mongoose";


const todoSchema = new mongoose.Schema({
    title: { type: String, required: true },
    completed: { type: Boolean, default: false },
}, { versionKey: false, timestamps: true });

export const todoModel = model('todo', todoSchema)