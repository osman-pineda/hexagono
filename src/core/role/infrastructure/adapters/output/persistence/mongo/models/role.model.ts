import { model, Schema } from "mongoose";

const roleSchema = new Schema({
    name: { type: String, required: true, unique: true, trim: true, uppercase: true },
    description: { type: String, default: "", trim: true },
    permissions: [{ type: Schema.Types.ObjectId, ref: "Permission" }],
},
    {
        timestamps: true,
    }
)

export const RoleModel = model("Role", roleSchema);
