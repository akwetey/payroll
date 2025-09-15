import mongoose, { Schema, Document } from 'mongoose';

export type PayrollStatus = 'draft' | 'processed' | 'paid' | 'reversed';

export interface IPayroll extends Document {
  periodStart: Date;
  periodEnd: Date;
  employee: mongoose.Types.ObjectId;
  grossPay: number;
  deductions: {
    ssnitEmployee: number;
    ssnitEmployer: number;
    paye: number;
    other: number;
  };
  netPay: number;
  status: PayrollStatus;
  payslipUrl?: string;
}

const PayrollSchema = new Schema<IPayroll>({
  periodStart: Date,
  periodEnd: Date,
  employee: { type: Schema.Types.ObjectId, ref: 'Employee', required: true },
  grossPay: Number,
  deductions: { type: Schema.Types.Mixed, default: {} },
  netPay: Number,
  status: { type: String, enum: ['draft','processed','paid','reversed'], default: 'draft' },
  payslipUrl: String
}, { timestamps: true });

export const Payroll = mongoose.model<IPayroll>('Payroll', PayrollSchema);
