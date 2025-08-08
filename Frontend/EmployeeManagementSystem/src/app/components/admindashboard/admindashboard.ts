import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Leaveservice } from '../../services/leaveservice';

@Component({
  selector: 'app-admindashboard',
  standalone: false,
  templateUrl: './admindashboard.html',
  styleUrl: './admindashboard.css'
})
export class Admindashboard {

  totalEmployees:any;
  attendancePercent:any;
  tasksCount:any;

  constructor(private router:Router){}

  // onRegister(){
  //   this.router.navigate(['adminregisterurl']);
  // }

  onView(){
    
  }

  // onApprove(){
  //   this.router.navigate(['manageleaveurl']);
  // }

  logout() {
    
    localStorage.clear();
    this.router.navigate(['loginurl']);
  }


}
