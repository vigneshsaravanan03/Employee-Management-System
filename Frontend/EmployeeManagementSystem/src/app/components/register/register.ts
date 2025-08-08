import { Component } from '@angular/core';
import { Employee } from '../../model/employeemodel';
import { Adminservice } from '../../services/adminservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  constructor(private adminService:Adminservice, private router:Router){}
  employee = new Employee();
  departmentId:any;
  submitError: string = '';
  submitSuccess: boolean = false;
  registerEmployee(){
    this.adminService.getDepartmentById(this.departmentId).subscribe(
      (data:any)=>
      {
        if(data!=null)
        {
          console.log("department object");
          console.log(data);
          this.adminService.addEmployee(this.employee,this.departmentId).subscribe(
      (data:any)=>{
        console.log("employee object");
        console.log(data);
        if(data!=null){
          alert("Registeration success");

        }
        else{
          alert("Registeration Failed");
        }
      }
    );
    
        }else
          alert("department id not present");
      }
    )
    
    
  }

  onFileSelected(event: any) {
  const file = event.target.files[0];
  if (file) {
    // You can convert it to Base64, FormData, or store temporarily
    this.employee.photo = file;
  }
}

  logout() {
    
    localStorage.clear();
    this.router.navigate(['loginurl']);
  }

}
