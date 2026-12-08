import { model, Schema } from "mongoose";

const customerSchema = new Schema({
    name: { type: String, required: true, trim: true },
    document: { type: String, required: true, unique: true, trim: true, uppercase: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
},
    {
        timestamps: true,
    }
)

export const CustomerModel = model("Customer", customerSchema);
