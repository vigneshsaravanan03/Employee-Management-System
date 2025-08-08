import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Adminservice } from '../../services/adminservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-myprofile',
  standalone: false,
  templateUrl: './myprofile.html',
  styleUrl: './myprofile.css'
})
export class Myprofile implements OnInit{
  empId:any;
  employee:any;
  constructor(private adminService: Adminservice,private router:Router, private cdr:ChangeDetectorRef){}

  ngOnInit(): void {
    
  this.empId = sessionStorage.getItem("empId");
  this.adminService.getEmployeeById(this.empId).subscribe(
    (data:any)=>{
      console.log(data);
      this.employee = data;
      this.cdr.detectChanges();
    }
  )
  }

    
    logout(){
    sessionStorage.clear();
    this.router.navigate(['employeeloginurl']);
  }

}
