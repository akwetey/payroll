# GH Payroll (sample)

This repository is a minimal Node.js + TypeScript payroll system scaffold with:
- JWT auth
- RBAC
- Payroll models
- Ghana tax service (placeholder PAYE)
- PDF payslip generation (pdfkit)
- Pagination and field-level validation
- Invoice endpoints and dashboard overview

Install:
```
npm install
cp .env.example .env
npm run dev
```

Download payslips are stored in the `payslips/` folder by default.
