import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Adminservice } from '../../services/adminservice';

@Component({
  selector: 'app-salary',
  standalone: false,
  templateUrl: './salary.html',
  styleUrl: './salary.css'
})
export class Salary implements OnInit{

  empSalaryObj: any;
  empid: any;
  selectedMonth: string = '';
  selectedYear: number | null = null;
  todayDate: Date = new Date();
  loading: boolean = true;

  months: string[] = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  constructor(
    private adminService: Adminservice,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.empid = sessionStorage.getItem('empId');
    if (!this.empid) {
      alert('No employee logged in. Please log in again.');
      this.router.navigate(['employeeloginurl']);
    }
  }

  fetchSalary(): void {
    if (!this.selectedMonth || !this.selectedYear) {
      alert('Please select both month and year');
      return;
    }

    this.loading = true;
    this.empSalaryObj = null;

    // Assuming your backend API accepts month and year
    this.adminService.getSalaryByEmpId(this.empid, this.selectedMonth, this.selectedYear).subscribe({
      next: (data) => {
        this.empSalaryObj = data;
        console.log(data);
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching salary:', err);
        this.empSalaryObj = null;
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  downloadPayslip(empId: number): void {
    this.adminService.downloadPayslip(empId).subscribe({
      next: (response) => {
        const blob = new Blob([response], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `payslip_${empId}.pdf`;
        link.click();
        window.URL.revokeObjectURL(url);
      },
      error: (err) => {
        console.error('Download failed:', err);
        alert('Failed to download payslip.');
      }
    });
  }

  logout(): void {
    sessionStorage.clear();
    this.router.navigate(['employeeloginurl']);
  }

}
