import { Schema, model } from "mongoose";

const userSchema = new Schema(
    {
        name:
        {
            type: String,
            required: true
        },
        email:
        {
            type: String,
            required: true,
            unique: true,
            lowercase: true
        },
        password:
        {
            type: String,
            required: true
        },
        phone: // phone will be encrypted
        {
            type: String,
            required: true
        },
        age: {
            type: Number,
            min: 18,
            max: 60
        },  // 18..60 validation 
    },
    
    { timestamps: true }
);

export const UserModel = model("User", userSchema);