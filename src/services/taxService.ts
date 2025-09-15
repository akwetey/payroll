import { GH_CONFIG } from '../config';

export function calculateGhanaDeductions({ basicSalary, benefits = 0, taxExemptions = 0 }: { basicSalary:number, benefits?:number, taxExemptions?:number }) {
  const gross = basicSalary + (benefits || 0);
  const ssnitEmployee = +(gross * (GH_CONFIG.employeeSSNITPercent/100)).toFixed(2);
  const ssnitEmployer = +(gross * (GH_CONFIG.employerSSNITPercent/100)).toFixed(2);

  const taxableIncome = Math.max(0, gross - ssnitEmployee - (taxExemptions || 0));
  const paye = +((taxableIncome * 0.10)).toFixed(2); // placeholder simple rate
  const other = 0;

  const net = +(gross - ssnitEmployee - paye - other).toFixed(2);
  return { gross, ssnitEmployee, ssnitEmployer, paye, other, net };
}
