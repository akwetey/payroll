import express from 'express';
import mongoose from 'mongoose';
import { MONGO_URI, PORT } from './config';
import authRoutes from './routes/authRoutes';
import payrollRoutes from './routes/payrollRoutes';
import invoiceRoutes from './routes/invoiceRoutes';
import dashboardRoutes from './routes/dashboardRoutes';
import employeeRoutes from "./routes/employeeRoutes";

const app = express();
app.use(express.json());

mongoose.connect(MONGO_URI).then(() => console.log('Mongo connected')).catch(err => console.error(err));

app.use('/api/auth', authRoutes);
app.use('/api/payrolls', payrollRoutes);
app.use('/api/invoices', invoiceRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use("/api/employees", employeeRoutes);  

app.use((err: any, req: any, res: any, next: any) => {
  console.error(err);
  res.status(500).json({ success:false, error:{ message: 'Internal server error' }});
});

app.listen(PORT, () => console.log(`Server running on ${PORT}`));
