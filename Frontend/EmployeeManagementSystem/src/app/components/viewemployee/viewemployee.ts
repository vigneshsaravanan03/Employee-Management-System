import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Adminservice } from '../../services/adminservice';

@Component({
  selector: 'app-viewemployee',
  standalone: false,
  templateUrl: './viewemployee.html',
  styleUrl: './viewemployee.css'
})
export class Viewemployee implements OnInit{

  employee:any;
  p:number=1;
  count:number=10;

  constructor(private router:Router,private adminservice:Adminservice,private cdr:ChangeDetectorRef){}

  ngOnInit(): void {
    this.loadEmployee();
    
  }

  loadEmployee(){
    this.adminservice.getAllEmployees().subscribe(
      (data:any)=>{
        console.log(data);
        this.employee=data;
        this.cdr.detectChanges();
      }
    )
  }

  updateEmployee(empId:any){
    this.router.navigate(['updateemployeeurl',empId]);

  }

  deleteEmployee(empId:any,empName:any){
    if (confirm(`Are you sure you want to delete this employee?${empId}: ${empName}`)) {
      this.adminservice.deleteEmployeeById(empId).subscribe({
        next: () => {
          this.loadEmployee();
          // alert(`Employee ${empName} Deleted`);
          this.cdr.detectChanges();
          
        },
        error: (err) => console.error('Delete failed:', err)
      });
    }

  }

   logout() {
    
    localStorage.clear();
    this.router.navigate(['loginurl']);
  }


}
