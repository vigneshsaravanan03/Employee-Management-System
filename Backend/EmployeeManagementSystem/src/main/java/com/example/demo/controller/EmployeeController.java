package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.model.Employee;
import com.example.demo.service.EmployeeService;

import jakarta.validation.Valid;

@RestController
@CrossOrigin(origins="http://localhost:4200")
@RequestMapping("/employee/api")

public class EmployeeController {
    
    @Autowired
    private EmployeeService employeeService;
    
    // 1. Add Employee
    @PostMapping(value="/add/{deptid}")
    public ResponseEntity<Employee> addEmployee(@Valid @RequestBody Employee employeewithoutId, @PathVariable("deptid") int deptId) {
        Employee employeewithId = employeeService.addEmployee(employeewithoutId,deptId);
        return new ResponseEntity<>(employeewithId, HttpStatus.CREATED);
    }

    // 2. Get All Employees
    @GetMapping("/all")
    public List<Employee> getAllEmployee() {
        return employeeService.getAllEmployee();
    }

    // 3. Get Employee By ID
    @GetMapping("/get/{empid}")
    public ResponseEntity<Employee> getEmployeeById(@PathVariable("empid") int empId) {
        Employee employee = employeeService.getEmployeeById(empId);
        return new ResponseEntity<>(employee, HttpStatus.OK);
    }

    // 4. Delete Employee By ID
    @DeleteMapping("/delete/{empid}")
    public ResponseEntity<String> deleteEmployeeById(@PathVariable("empid") int empId) {
        employeeService.deleteEmployeeById(empId);
        return new ResponseEntity<>("Employee deleted successfully", HttpStatus.OK);
    }

    // 5. Update Employee By ID
    @PutMapping("/update/{empid}")
    public ResponseEntity<Employee> updateEmployeeById(@PathVariable("empid") int empId, @RequestBody Employee employee) {
        Employee updatedEmployee = employeeService.updateEmployeeById(empId, employee);
        return new ResponseEntity<>(updatedEmployee, HttpStatus.CREATED);
    }

    // 6. Employee Login
    @PostMapping("/login")
    public ResponseEntity<Employee> employeeLogin(@RequestBody Employee employee) {
        Employee emp = employeeService.employeeLogin(employee);
        if (emp != null) {
            return new ResponseEntity<>(emp ,HttpStatus.OK);
        } else {
            return new ResponseEntity<>(null,HttpStatus.BAD_REQUEST);
        }
    }
    
    //7. add list of employees
    @PostMapping("/bulk-add")
    public ResponseEntity<List<Employee>> addMultipleEmployees(@RequestBody List<@Valid Employee> employees) {
        List<Employee> savedEmployees = employeeService.addMultipleEmployees(employees);
        return new ResponseEntity<>(savedEmployees, HttpStatus.CREATED);
    }

}