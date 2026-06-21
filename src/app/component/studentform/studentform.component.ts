import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-studentform',
  templateUrl: './studentform.component.html',
  styleUrls: ['./studentform.component.scss']
})
export class StudentformComponent implements OnInit {
@ViewChild('stdform') stdform!:NgForm
  constructor() { }

  ngOnInit(): void {

  }
  onsubmit(){
    if(this.stdform.invalid){
      this.stdform.control.markAllAsTouched()
    }else{
      this.stdform.reset()
    }
  }

}
