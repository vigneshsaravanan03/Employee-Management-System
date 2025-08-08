package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.model.Salary;
import com.example.demo.service.SalaryService;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/salary")
public class SalaryController {

    @Autowired
    private SalaryService salaryService;

//    @PostMapping("/generate/{empId}")
//    public Salary generateSalary(@PathVariable Integer empId,
//                                  @RequestParam String month,
//                                  @RequestParam Integer year) {
//        return salaryService.generateSalary(empId, month, year);
//    }
    @PostMapping("/generate/{empId}/{month}/{year}")
    public ResponseEntity<Salary> generateSalary(
    		@PathVariable Integer empId,
    	    @PathVariable String month,
    	    @PathVariable Integer year) {
        Salary salary = salaryService.generateSalary(empId, month, year);
        return new ResponseEntity<>(salary, HttpStatus.CREATED);
    }
    
    @GetMapping("/{empId}/{month}/{year}")
    public Salary getSalaryByEmpIdMonthYear(
            @PathVariable Integer empId,
            @PathVariable String month,
            @PathVariable Integer year) {
        return salaryService.getSalaryByEmpIdMonthYear(empId, month, year);
    }


    @GetMapping("/employee/{empId}")
    public List<Salary> getSalariesByEmployee(@PathVariable Integer empId) {
        return salaryService.getSalariesByEmployeeId(empId);
    }

    @GetMapping("/{id}")
    public Salary getSalaryById(@PathVariable Long id) {
        return salaryService.getSalaryById(id);
    }
    
    @GetMapping("/{empId}/payslip")
    public ResponseEntity<byte[]> downloadPayslip(@PathVariable Integer empId) {
        byte[] pdf = salaryService.generatePayslipPdf(empId);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_PDF);
        headers.setContentDispositionFormData("attachment", "payslip_emp_" + empId + ".pdf");

        return new ResponseEntity<>(pdf, headers, HttpStatus.OK);
    }

    @GetMapping
    public List<Salary> getSalaries()
    {
    return salaryService.getAllSalaries();
    }
    
}
