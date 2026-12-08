import { model, Schema } from "mongoose";

const userSchema = new Schema({
    username: String,
    email: String,
    password: String,
    roles: [{ type: Schema.Types.ObjectId, ref: "Role" }],
},
    { 
        timestamps: true,
    }
)

export const UserModel = model("User", userSchema);
