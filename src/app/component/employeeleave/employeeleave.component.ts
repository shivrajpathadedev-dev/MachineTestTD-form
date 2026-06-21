import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-employeeleave',
  templateUrl: './employeeleave.component.html',
  styleUrls: ['./employeeleave.component.scss']
})
export class EmployeeleaveComponent implements OnInit {
@ViewChild('empform') empform!:NgForm
formdate!:string;
ToDate!:string;
  constructor() { }

  ngOnInit(): void {
  }

   onsubmit() {

  if (!this.formdate || !this.ToDate) {
    alert('Please select both dates');
    return;
  }

  if (new Date(this.ToDate) < new Date(this.formdate)) {
    alert('To Date cannot be less than From Date');
    return;
  }
  this.empform.reset()

  console.log('Form Submitted');
}
}
