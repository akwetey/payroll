import { Router } from 'express';
import { body } from 'express-validator';
import { register, login } from '../controllers/authController';

const r = Router();

r.post('/register',
  body('email').isEmail().withMessage('Valid email required'),
  body('password').isLength({ min: 6 }).withMessage('password min 6 chars'),
  body('name').notEmpty().withMessage('name required'),
  register
);

r.post('/login', login);

export default r;
