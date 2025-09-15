import mongoose, { Schema, Document } from 'mongoose';

export type InvoiceStatus = 'draft' | 'issued' | 'paid' | 'cancelled';

export interface IInvoice extends Document {
  invoiceNo: string;
  employer: mongoose.Types.ObjectId;
  amount: number;
  status: InvoiceStatus;
  issuedAt?: Date;
  paidAt?: Date;
  forPayrollRun?: mongoose.Types.ObjectId;
}

const InvoiceSchema = new Schema<IInvoice>({
  invoiceNo: { type: String, required: true, unique: true },
  employer: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  status: { type: String, enum: ['draft','issued','paid','cancelled'], default: 'draft' },
  issuedAt: Date,
  paidAt: Date,
  forPayrollRun: { type: Schema.Types.ObjectId, ref: 'Payroll' }
}, { timestamps: true });

export const Invoice = mongoose.model<IInvoice>('Invoice', InvoiceSchema);
