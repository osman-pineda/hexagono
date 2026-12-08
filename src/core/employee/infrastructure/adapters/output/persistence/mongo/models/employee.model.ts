import { model, Schema } from "mongoose";

const employeeSchema = new Schema({
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    document: { type: String, required: true, unique: true, trim: true, uppercase: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    position: { type: String, required: true, trim: true },
    salary: { type: Number, required: true, min: 0 },
    hireDate: { type: Date, required: true },
},
    {
        timestamps: true,
    }
)

export const EmployeeModel = model("Employee", employeeSchema);
