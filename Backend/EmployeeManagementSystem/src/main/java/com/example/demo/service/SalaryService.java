package com.example.demo.service;



import java.util.List;

import com.example.demo.model.Salary;

public interface SalaryService {
	
    Salary generateSalary(Integer empId, String month, Integer year);
    List<Salary> getSalariesByEmployeeId(Integer empId);
    Salary getSalaryById(Long id);
    
    byte[] generatePayslipPdf(Integer empId);
	public List<Salary> getAllSalaries();
	
	Salary getSalaryByEmpIdMonthYear(Integer empId, String month, Integer year);
	
}
