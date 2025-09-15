import { Request, Response } from 'express';
import { Invoice } from '../models/Invoice';
import { validationResult } from 'express-validator';

export const createInvoice = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const mapped = errors.array().map(e => ({ field: e.param, message: e.msg }));
    return res.status(400).json({ success:false, error:{ message: 'Validation failed', fields: mapped }});
  }
  const { invoiceNo, amount, forPayrollRun } = req.body;
  const inv = new Invoice({
    invoiceNo, employer: req.user._id, amount, forPayrollRun
  });
  await inv.save();
  res.status(201).json({ success:true, data: inv });
};

export const issueInvoice = async (req: Request, res: Response) => {
  const id = req.params.id;
  const inv = await Invoice.findById(id);
  if (!inv) return res.status(404).json({ success:false, error:{ message:'Invoice not found' }});
  inv.status = 'issued';
  inv.issuedAt = new Date();
  await inv.save();
  res.json({ success:true, data: inv });
};

export const payInvoice = async (req: Request, res: Response) => {
  const id = req.params.id;
  const inv = await Invoice.findById(id);
  if (!inv) return res.status(404).json({ success:false, error:{ message:'Invoice not found' }});
  inv.status = 'paid';
  inv.paidAt = new Date();
  await inv.save();
  res.json({ success:true, data: inv });
};

export const listInvoices = async (req: Request, res: Response) => {
  const items = await Invoice.find({ employer: req.user._id }).sort({ createdAt: -1 });
  res.json({ success:true, data: items });
};
