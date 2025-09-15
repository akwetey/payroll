import dotenv from 'dotenv';
dotenv.config();

export const JWT_SECRET = process.env.JWT_SECRET || 'change-me';
export const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/gh-payroll';
export const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

export const GH_CONFIG = {
  employeeSSNITPercent: 5.5,
  employerSSNITPercent: 13,
  NHIL: 2.5,
  GETFUND: 2.5,
  CHRL: 1.0
};
