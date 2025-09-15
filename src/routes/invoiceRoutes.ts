import { Router } from 'express';
import { body, param } from 'express-validator';
import { authRequired } from '../middleware/auth';
import { permit } from '../middleware/rbac';
import { createInvoice, issueInvoice, payInvoice, listInvoices } from '../controllers/invoiceController';

const r = Router();
r.use(authRequired);

r.post('/', permit(['admin','payroll']), body('invoiceNo').notEmpty().withMessage('invoiceNo required'), body('amount').isNumeric().withMessage('amount numeric'), createInvoice);
r.post('/:id/issue', permit(['admin','payroll']), param('id').isMongoId(), issueInvoice);
r.post('/:id/pay', permit(['admin','payroll']), param('id').isMongoId(), payInvoice);
r.get('/', permit(['admin','payroll','manager']), listInvoices);

export default r;
