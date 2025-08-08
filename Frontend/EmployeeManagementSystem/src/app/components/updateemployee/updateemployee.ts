import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Adminservice } from '../../services/adminservice';
import { ActivatedRoute, Router } from '@angular/router';
import { Employee } from '../../model/employeemodel';

@Component({
  selector: 'app-updateemployee',
  standalone: false,
  templateUrl: './updateemployee.html',
  styleUrl: './updateemployee.css'
})
export class Updateemployee implements OnInit{
  empId:any;
  employeeForm:any;
  employee:any;
  departmentId:any;
  constructor(private adminservice:Adminservice,private router:Router,private cdr:ChangeDetectorRef, private route:ActivatedRoute){}

  ngOnInit() {
  this.empId = Number(this.route.snapshot.paramMap.get('empid')); 

  if (this.empId) {
    this.adminservice.getEmployeeById(this.empId).subscribe({
      next: (res) => {
        console.log(res);
        this.employee = res;
      },
      error: (err) => {
        console.error('Error fetching employee', err);
      }
    });
  }
}


  onSubmit(){
    // console.log(this.employee,"employee");
    this.adminservice.getDepartmentById(this.employee.department).subscribe({
      next: (res) => {
        console.log(res);
        this.employee.department = res;
      },
      error: (err) => {
        console.error('Error fetching employee', err);
      }
    });
    this.adminservice.updateEmployeeById(this.empId,this.employee).subscribe({
  next: (res) => {
    this.cdr.detectChanges();
    console.log(res);
    alert('Employee updated successfully');
    this.router.navigate(['/viewemployeeurl']); // redirect after update
  },
  error: (err) => {
    console.error('Error updating employee', err);
  }
});

  }

}
