import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-jobform',
  templateUrl: './jobform.component.html',
  styleUrls: ['./jobform.component.scss']
})
export class JobformComponent implements OnInit {
@ViewChild('jobform') jobform!:NgForm
  constructor() { }

  ngOnInit(): void {
  }

  onSubmit(){
    if(this.jobform.invalid){
      this.jobform.control.markAllAsTouched()
    }else{
      this.jobform.reset()
    }
  }

}
