import { Schema, model, Document } from "mongoose";

export interface IEmployee extends Document {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  position: string;
  department?: string;
  basicSalary: number;
  allowances?: number;
  ssnitNumber?: string; // Ghana-specific
  createdAt: Date;
}

const employeeSchema = new Schema<IEmployee>(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String },
    position: { type: String, required: true },
    department: { type: String },
    basicSalary: { type: Number, required: true },
    allowances: { type: Number, default: 0 },
    ssnitNumber: { type: String },
  },
  { timestamps: true }
);

export default model<IEmployee>("Employee", employeeSchema);