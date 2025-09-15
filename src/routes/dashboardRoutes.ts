import { Router } from 'express';
import { authRequired } from '../middleware/auth';
import { permit } from '../middleware/rbac';
import { overview } from '../controllers/dashboardController';

const r = Router();
r.use(authRequired);

r.get('/overview', permit(['admin','payroll','manager']), overview);

export default r;
