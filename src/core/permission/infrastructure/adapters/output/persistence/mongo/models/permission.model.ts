import { model, Schema } from "mongoose";

const permissionSchema = new Schema({
    name: { type: String, required: true, unique: true, trim: true, lowercase: true },
    description: { type: String, default: "", trim: true },
},
    {
        timestamps: true,
    }
)

export const PermissionModel = model("Permission", permissionSchema);
