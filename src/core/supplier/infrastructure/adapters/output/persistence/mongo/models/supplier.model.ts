import { model, Schema } from "mongoose";

const supplierSchema = new Schema({
    name: { type: String, required: true, trim: true },
    rif: { type: String, required: true, unique: true, trim: true, uppercase: true },
    contactName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
},
    {
        timestamps: true,
    }
)

export const SupplierModel = model("Supplier", supplierSchema);
