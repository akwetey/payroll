import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { Payroll } from '../models/Payroll';
import { calculateGhanaDeductions } from '../services/taxService';
import { getPagination } from '../utils/pagination';
import { generatePayslipPDF } from '../services/pdfService';
import fs from 'fs';
import path from 'path';

export const createPayroll = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const mapped = errors.array().map(e => ({ field: e.param, message: e.msg }));
    return res.status(400).json({ success:false, error: { message: 'Validation failed', fields: mapped }});
  }
  const { employee, periodStart, periodEnd, grossPay } = req.body;
  const payroll = new Payroll({
    employee, periodStart, periodEnd, grossPay,
    deductions: {}, netPay: 0, status: 'draft'
  });
  await payroll.save();
  return res.status(201).json({ success:true, data: payroll });
};

export const listPayrolls = async (req: Request, res: Response) => {
  const { limit, skip, page } = getPagination(req.query);
  const filter: any = {};
  if (req.user.role === 'employee') filter.employee = req.user._id;
  const [items, total] = await Promise.all([
    Payroll.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).populate('employee'),
    Payroll.countDocuments(filter)
  ]);
  return res.json({ success:true, data: { items, meta: { total, page, limit } }});
};

export const getPayroll = async (req: Request, res: Response) => {
  const id = req.params.id;
  const p = await Payroll.findById(id).populate('employee');
  if (!p) return res.status(404).json({ success:false, error: { message: 'Payroll not found' }});
  if (req.user.role === 'employee' && (p.employee as any).user.toString() !== req.user._id.toString()) {
    return res.status(403).json({ success:false, error: { message: 'Forbidden' }});
  }
  return res.json({ success:true, data: p });
};

export const processPayroll = async (req: Request, res: Response) => {
  const id = req.params.id;
  const p = await Payroll.findById(id).populate('employee');
  if (!p) return res.status(404).json({ success:false, error: { message: 'Payroll not found' }});
  const deductions = calculateGhanaDeductions({ basicSalary: (p as any).employee.basicSalary, benefits: (p as any).employee.benefits });
  p.deductions = {
    ssnitEmployee: deductions.ssnitEmployee,
    ssnitEmployer: deductions.ssnitEmployer,
    paye: deductions.paye,
    other: deductions.other
  };
  p.netPay = deductions.net;
  p.status = 'processed';
  await p.save();

  // generate payslip
  try {
    const filePath = await generatePayslipPDF(p as any);
    p.payslipUrl = filePath;
    await p.save();
  } catch (err) {
    console.error('Payslip generation failed', err);
  }

  return res.json({ success:true, data: p });
};

export const downloadPayslip = async (req: Request, res: Response) => {
  const id = req.params.id;
  const p = await Payroll.findById(id).populate('employee');
  if (!p) return res.status(404).json({ success:false, error:{ message:'Payroll not found' }});

  if (!p.payslipUrl || !fs.existsSync(p.payslipUrl)) {
    return res.status(404).json({ success:false, error:{ message:'Payslip not generated yet' }});
  }

  if (req.user.role === 'employee' && (p.employee as any).user.toString() !== req.user._id.toString()) {
    return res.status(403).json({ success:false, error:{ message:'Forbidden' }});
  }

  res.download(path.resolve(p.payslipUrl));
};
