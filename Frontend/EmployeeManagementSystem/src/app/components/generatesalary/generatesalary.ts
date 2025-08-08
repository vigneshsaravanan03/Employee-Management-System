import { Component } from '@angular/core';
import { Adminservice } from '../../services/adminservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-generatesalary',
  standalone: false,
  templateUrl: './generatesalary.html',
  styleUrl: './generatesalary.css'
})
export class Generatesalary {

  constructor(private adminService:Adminservice,private router:Router){}

  generateForm = {
  empId: null,
  month: '',
  year: new Date().getFullYear()
};

months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

generateSalary(): void {
  const { empId, month, year } = this.generateForm;
  if (!empId || !month || !year) {
    alert('Please fill all fields');
    return;
  }

  this.adminService.generateSalary(empId, month, year).subscribe({
    next: (response) => {
      alert('Salary generated successfully!');
      // this.loadSalaries(); // refresh table
    },
    error: (err) => {
      console.error('Generation failed:', err);
      alert('Failed to generate salary');
    }
  });
}

  logout() {
    
    localStorage.clear();
    this.router.navigate(['loginurl']);
  }

}
