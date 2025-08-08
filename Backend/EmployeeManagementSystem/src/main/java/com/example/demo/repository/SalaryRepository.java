package com.example.demo.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.model.Salary;

public interface SalaryRepository extends JpaRepository<Salary, Long> {
    public List<Salary> findByEmployeeEmpId(Integer empId);

	public Salary findTopByEmployeeEmpIdOrderByGeneratedDateDesc(Integer empId);
	
	public Salary findByEmployee_EmpIdAndMonthAndYear(Integer empId, String month, Integer year);
}

