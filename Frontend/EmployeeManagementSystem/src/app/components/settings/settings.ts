import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Adminservice } from '../../services/adminservice';

@Component({
  selector: 'app-settings',
  standalone: false,
  templateUrl: './settings.html',
  styleUrl: './settings.css'
})
export class Settings implements OnInit{
    

  empId: any;
  employee: any = {};

  oldPassword: string = '';
  newPassword: string = '';
  confirmPassword: string = '';

  constructor(private adminService: Adminservice,private router:Router,private cdr: ChangeDetectorRef){}

    ngOnInit(): void {
    this.empId = sessionStorage.getItem('empId');
    if (this.empId) {
      this.adminService.getEmployeeById(this.empId).subscribe({
        next: (res) => {
          this.employee = res;
        },
        error: (err) => {
          console.error('Error fetching employee data', err);
        }
      });
    }
  }

  onSubmit(): void {
    // Password validations
    if (this.oldPassword !== this.employee.password) {
      alert('Old password is incorrect');
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      alert('New password and Confirm password do not match');
      return;
    }

    // Set the new password
    this.employee.password = this.newPassword;

    // Update employee
    this.adminService.updateEmployeeById(this.empId, this.employee).subscribe({
      next: (res) => {
        this.cdr.detectChanges();
        alert('Profile updated successfully');
      },
      error: (err) => {
        console.error('Error updating employee', err);
      }
    });
  }

    logout(){
    sessionStorage.clear();
    this.router.navigate(['employeeloginurl']);
  }
}
