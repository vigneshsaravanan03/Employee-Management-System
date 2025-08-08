import { Component } from '@angular/core';
import { Adminservice } from '../../services/adminservice';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  constructor(private adminService:Adminservice,private router:Router){

  }
  status:boolean=false;
  loginData = {
    email:'',
    password:''
  };
  onLogin(){
   this.status= this.adminService.adminLogin(this.loginData.email,this.loginData.password);
   if(this.status===true){
    alert("Login Success");
    this.router.navigate(['admindashurl']);
    console.log("Login Data",this.loginData);
  }else
  {
    alert("Login Failed");
  }

}
}
