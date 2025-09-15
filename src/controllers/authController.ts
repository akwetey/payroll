import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';
import { JWT_SECRET } from '../config';
import { validationResult } from 'express-validator';

export const register = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const mapped = errors.array().map(e => ({ field: e.param, message: e.msg }));
    return res.status(400).json({ success:false, error: { message: 'Validation failed', fields: mapped }});
  }
  const { email, password, name, role } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ success:false, error: { message: 'Email already registered' }});
  const user = new User({ email, password, name, role });
  await user.save();
  res.status(201).json({ success:true, data: { id: user._id, email: user.email, name: user.name }});
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ success:false, error: { message: 'Invalid credentials' }});
  const match = await user.comparePassword(password);
  if (!match) return res.status(401).json({ success:false, error: { message: 'Invalid credentials' }});
  const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '8h' });
  res.json({ success:true, data: { token }});
};
