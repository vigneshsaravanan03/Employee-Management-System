import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { LeaveModel } from '../../model/leavemodel';
import { Leaveservice } from '../../services/leaveservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-manageleave',
  standalone: false,
  templateUrl: './manageleave.html',
  styleUrl: './manageleave.css'
})
export class Manageleave implements OnInit{
  pendingLeaves: any;
  p:number=1;
  count:number=10;

  constructor(private leaveService:Leaveservice,private cdr: ChangeDetectorRef, private router:Router){}

  ngOnInit(): void {
    this.fetchAllPendingLeaves();
  }

  fetchAllPendingLeaves(){
    this.leaveService.getPendingLeaves().subscribe(
      (data:any)=>{
        console.log(data);
        this.pendingLeaves=data;
        this.cdr.detectChanges();
      }
    )
  }

  approveLeave(leaveId:any){
    this.leaveService.approveLeave(leaveId).subscribe(
      ()=>{
        this.fetchAllPendingLeaves();
        this.cdr.detectChanges();
        alert("Leave Approved");
      }
    )

  }

  rejectLeave(leaveId:any){
    this.leaveService.rejectLeave(leaveId).subscribe(
      ()=>{
        this.fetchAllPendingLeaves();
        this.cdr.detectChanges();
        alert("Leave Rejected");
      }
    )
  }

    logout() {
    
    localStorage.clear();
    this.router.navigate(['loginurl']);
  }



}
