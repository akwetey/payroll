import { Request, Response } from "express";
import Employee from "../models/Employee";
import { validationResult } from 'express-validator';

// Create Employee
export const createEmployee = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const mapped = errors.array().map(e => ({ field: e.param, message: e.msg }));
    return res.status(400).json({ success:false, error: { message: 'Validation failed', fields: mapped }});
  }

    const employee = new Employee(req.body);
    await employee.save();
    res.status(201).json({ success: true, data: employee });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get All Employees (with pagination)
export const getEmployees = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    const employees = await Employee.find().skip(skip).limit(limit);
    const total = await Employee.countDocuments();

    res.json({ success: true, data: employees, meta: { total, page, limit } });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get Single Employee
export const getEmployee = async (req: Request, res: Response) => {
  try {
    
    const employee = await Employee.findById(req.params.id);
    if (!employee) return res.status(404).json({ success: false, message: "Employee not found" });

    res.json({ success: true, data: employee });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Update Employee
export const updateEmployee = async (req: Request, res: Response) => {
  try {

 const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const mapped = errors.array().map(e => ({ field: e.param, message: e.msg }));
    return res.status(400).json({ success:false, error: { message: 'Validation failed', fields: mapped }});
  }

    const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!employee) return res.status(404).json({ success: false, message: "Employee not found" });

    res.json({ success: true, data: employee });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Delete Employee
export const deleteEmployee = async (req: Request, res: Response) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) return res.status(404).json({ success: false, message: "Employee not found" });

    res.json({ success: true, message: "Employee deleted" });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};