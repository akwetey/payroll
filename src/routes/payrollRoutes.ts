import { Router } from 'express';
import { body, param } from 'express-validator';
import { authRequired } from '../middleware/auth';
import { permit } from '../middleware/rbac';
import { createPayroll, listPayrolls, processPayroll, getPayroll, downloadPayslip } from '../controllers/payrollController';

const r = Router();
r.use(authRequired);

r.post('/',
  permit(['admin','payroll']),
  body('employee').isMongoId().withMessage('employee must be a valid id'),
  body('periodStart').isISO8601().withMessage('periodStart must be a date'),
  body('periodEnd').isISO8601().withMessage('periodEnd must be a date'),
  body('grossPay').isNumeric().withMessage('grossPay must be a number'),
  createPayroll
);

r.get('/', permit(['admin','payroll','manager']), listPayrolls);
r.get('/:id', permit(['admin','payroll','manager','employee']), param('id').isMongoId(), getPayroll);
r.post('/:id/process', permit(['admin','payroll']), param('id').isMongoId(), processPayroll);
r.get('/:id/payslip', permit(['admin','payroll','manager','employee']), param('id').isMongoId(), downloadPayslip);

export default r;
