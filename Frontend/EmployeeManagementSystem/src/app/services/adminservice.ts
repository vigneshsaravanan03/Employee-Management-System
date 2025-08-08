import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { endpointurl } from '../model/backendport';
import { Employee } from '../model/employeemodel';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Adminservice {
  // private loggedInEmployee: Employee | null = null;
  constructor(private httpclient:HttpClient){

  }
   adminLogin(email:any, password:any)
  {
    if(email==="admin@teamnest.com" && password==="admin@2025")
    {
    return true;
    }else{
      return false;
    }
  
  }

  addEmployee(employee:any,departmentId:any){
    return this.httpclient.post(`${endpointurl}/employee/api/add/${departmentId}`,employee);
  }
  getDepartmentById(deptid:any)
  {
    return this.httpclient.get(`${endpointurl}/department/api/get/${deptid}`);
  }
  
  employeeLogin(employee:any): Observable<Employee>{
    return this.httpclient.post<Employee>(`${endpointurl}/employee/api/login`,employee);
  }

  getEmployeeById(empId:any){
    return this.httpclient.get(`${endpointurl}/employee/api/get/${empId}`);
  }

  getAllEmployees() {
  return this.httpclient.get(`${endpointurl}/employee/api/all`);

  }

  updateEmployeeById(empId:any, updatedEmployee:any){
    return this.httpclient.put(`${endpointurl}/employee/api/update/${empId}`, updatedEmployee);
  }

  deleteEmployeeById(empId:any){
    return this.httpclient.delete(`${endpointurl}/employee/api/delete/${empId}`);
  }

  getSalaries() {
  return this.httpclient.get(`${endpointurl}/salary`);
}

// downloadPayslip(empId: number) {
//   return this.httpclient.get(`${endpointurl}/salary/${empId}/payslip`, {
//     responseType: 'blob'});
// }

downloadPayslip(empId: number): Observable<Blob> {
  return this.httpclient.get(`${endpointurl}/salary/${empId}/payslip`, {
    responseType: 'blob' as 'json'
  }) as Observable<Blob>;
}

generateSalary(empId: number, month: string, year: number) {
  return this.httpclient.post(`${endpointurl}/salary/generate/${empId}/${month}/${year}`, {});
}
getSalaryByEmpId(empId:any,month:any,year:any)
{
  return this.httpclient.get(`${endpointurl}/salary/${empId}/${month}/${year}`);
}
// getSalaryByEmployeeId(){
//   return this.httpclient.get();
// }


  
}
