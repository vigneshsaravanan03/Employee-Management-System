package com.example.demo.serviceimpl;

import java.io.ByteArrayOutputStream;
import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.model.Employee;
import com.example.demo.model.Salary;
import com.example.demo.repository.EmployeeRepository;
import com.example.demo.repository.SalaryRepository;
import com.example.demo.service.SalaryService;
import com.itextpdf.text.Document;
import com.itextpdf.text.Paragraph;
import com.itextpdf.text.pdf.PdfWriter;

@Service
public class SalaryServiceImpl implements SalaryService {

    @Autowired
    private SalaryRepository salaryRepository;

    @Autowired
    private EmployeeRepository employeeRepository;
    
    @Override
    public Salary getSalaryByEmpIdMonthYear(Integer empId, String month, Integer year) {
        Salary salary = salaryRepository.findByEmployee_EmpIdAndMonthAndYear(empId, month, year);
        if (salary == null) {
            throw new RuntimeException(
                "Salary not found for EmpId: " + empId + ", Month: " + month + ", Year: " + year);
        }
        return salary;
    }
    
    @Override
    public Salary generateSalary(Integer empId, String month, Integer year) {
        Employee employee = employeeRepository.findById(empId)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        double annualSalary = employee.getSalary(); // Assume this is annual
        double monthlySalary = annualSalary / 12;

        double basic = monthlySalary * 0.40;
        double hra = monthlySalary * 0.20;
        double otherAllowance = monthlySalary * 0.20;
        double pf = monthlySalary * 0.10;
        double esi = monthlySalary * 0.10;

        double gross = basic + hra + otherAllowance;
        double net = gross - pf - esi;

        Salary salary = new Salary();
        salary.setEmployee(employee);
        salary.setBasic(basic);
        salary.setHra(hra);
        salary.setOtherAllowance(otherAllowance);
        salary.setPf(pf);
        salary.setEsi(esi);
        salary.setGrossSalary(gross);
        salary.setNetSalary(net);
        salary.setMonth(month);
        salary.setYear(year);
        salary.setGeneratedDate(LocalDate.now());

        return salaryRepository.save(salary);
    }

	@Override
	public List<Salary> getSalariesByEmployeeId(Integer empId) {
		// TODO Auto-generated method stub
		return salaryRepository.findByEmployeeEmpId(empId);
	}

    @Override
    public Salary getSalaryById(Long id) {
        return salaryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Salary not found"));
    }

	@Override
	public byte[] generatePayslipPdf(Integer empId) {
		// TODO Auto-generated method stub
		Salary salary = salaryRepository.findTopByEmployeeEmpIdOrderByGeneratedDateDesc(empId);
        if (salary == null) {
            throw new RuntimeException("No salary data found for employee ID: " + empId);
        }

        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        Document document = new Document();
        try {
            PdfWriter.getInstance(document, baos);
            document.open();

            document.add(new Paragraph("Payslip"));
            document.add(new Paragraph("Employee ID: " + empId));
            document.add(new Paragraph("Employee Name: " + salary.getEmployee().getEmpName()));
            document.add(new Paragraph("Basic Salary: " + salary.getBasic()));
            document.add(new Paragraph("HRA: " + salary.getHra()));
            document.add(new Paragraph("Other Allowance: " + salary.getOtherAllowance()));
            document.add(new Paragraph("Deductions: " + (salary.getPf() + salary.getEsi())));
            document.add(new Paragraph("Net Salary: " + salary.getNetSalary()));
            document.add(new Paragraph("Generated Date: " + salary.getGeneratedDate()));

            document.close();
        } catch (Exception e) {
            throw new RuntimeException("Error generating PDF", e);
        }

        return baos.toByteArray();
    }

	@Override
	public List<Salary> getAllSalaries() {
		// TODO Auto-generated method stub
		return salaryRepository.findAll();
	}
	}



	

	

	

	

	

