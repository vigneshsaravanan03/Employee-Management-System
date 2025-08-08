package com.example.demo.serviceimpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.model.Department;
import com.example.demo.model.Employee;
import com.example.demo.repository.EmployeeRepository;
import com.example.demo.service.DepartmentService;
import com.example.demo.service.EmployeeService;

import jakarta.validation.Valid;

@Service
public class EmployeeServiceImpl implements EmployeeService{
	
	@Autowired
	private EmployeeRepository employeeRepository;
	
	@Autowired
	private DepartmentService departmentService;
	
	@Override
	public Employee addEmployee(Employee employee,int deptId) {
		// TODO Auto-generated method stub
		Department department = departmentService.getDepartmentById(deptId);
		employee.setDepartment(department);
		return employeeRepository.save(employee);
	}
	
	@Override
	public List<Employee> getAllEmployee() {
		// TODO Auto-generated method stub
		return employeeRepository.findAll();
	}

	@Override
	public Employee getEmployeeById(int empId) {
		// TODO Auto-generated method stub
//		System.out.println(empId);
		return employeeRepository.findById(empId).get();
		
	}

	@Override
	public void deleteEmployeeById(int empId) {
		// TODO Auto-generated method stub
		Employee employee = getEmployeeById(empId);
		employeeRepository.deleteById(employee.getEmpId());
	}

	@Override
	public Employee updateEmployeeById(int empId, Employee newemployee) {
		// TODO Auto-generated method stub
		Employee oldemployee = getEmployeeById(empId);
		oldemployee.setEmpName(newemployee.getEmpName());
		oldemployee.setPhoneNo(newemployee.getPhoneNo());
		oldemployee.setRole(newemployee.getRole());
		oldemployee.setManagerId(newemployee.getManagerId());
		oldemployee.setSalary(newemployee.getSalary());
		oldemployee.setAddress(newemployee.getAddress());
		oldemployee.setDepartment(newemployee.getDepartment());
//		oldemployee.setDeptId(newemployee.getDepartment());
//		oldemployee.setEmail(newemployee.getEmail());
		oldemployee.setPassword(newemployee.getPassword());
		
		return employeeRepository.save(oldemployee);
	}
	@Override
	public Employee employeeLogin(Employee employee) {
		// TODO Auto-generated method stub
		return employeeRepository.findByEmailAndPassword(employee.getEmail(),employee.getPassword());
	}

	@Override
	public List<Employee> addMultipleEmployees(List<@Valid Employee> employees) {
		// TODO Auto-generated method stub
		return employeeRepository.saveAll(employees);
	}

}
