import { Request, Response } from 'express';
import { Payroll } from '../models/Payroll';
import { Invoice } from '../models/Invoice';

export const overview = async (req: Request, res: Response) => {
  const totalPayrolls = await Payroll.countDocuments();
  const processed = await Payroll.countDocuments({ status: 'processed' });
  const paid = await Payroll.countDocuments({ status: 'paid' });
  const totals = await Payroll.aggregate([
    { $match: {} },
    { $group: {
      _id: null,
      gross: { $sum: '$grossPay' },
      net: { $sum: '$netPay' },
      paye: { $sum: '$deductions.paye' }
    }}
  ]);
  const invoices = await Invoice.find({ status: 'issued' }).limit(10);
  res.json({
    success:true,
    data: {
      counts: { totalPayrolls, processed, paid },
      totals: totals[0] || { gross:0, net:0, paye:0 },
      pendingInvoices: invoices
    }
  });
};
