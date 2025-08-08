import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Employee } from '../../model/employeemodel';
import { Adminservice } from '../../services/adminservice';

@Component({
  selector: 'app-employeelogin',
  standalone: false,
  templateUrl: './employeelogin.html',
  styleUrl: './employeelogin.css'
})
export class Employeelogin {

  
  

  employee = new Employee();

  constructor(private router: Router, private adminService:Adminservice){}
  
  onEmployeeLogin(){
    this.adminService.employeeLogin(this.employee).subscribe(
      {
        next:(emp:Employee)=>{
        if (emp && emp.empId !== undefined && emp.empId !== null){
        // this.adminService.setLoggedInEmployee(emp);
        sessionStorage.setItem("empId",emp.empId.toString());
        alert("Employee logged In");
        
        this.router.navigate(['employeedashurl']);

        }
        
       
      },
       error:(error)=>{
        alert("Invalid Credentials");
        console.log("login failed",error);
      }
    }
    );
    
  }

}
