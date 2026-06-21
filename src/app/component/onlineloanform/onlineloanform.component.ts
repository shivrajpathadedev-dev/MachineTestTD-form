import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-onlineloanform',
  templateUrl: './onlineloanform.component.html',
  styleUrls: ['./onlineloanform.component.scss']
})
export class OnlineloanformComponent implements OnInit {
@ViewChild('loanform') loanform!:NgForm
  constructor() { }

  ngOnInit(): void {
  }

  onsubmit(){
    if(this.loanform.invalid){
      this.loanform.control.markAllAsTouched()
    }else{
      this.loanform.reset()
    }
  }
   numberOnly(event: KeyboardEvent): boolean {
  const charCode = event.which || event.keyCode;

  if (charCode < 48 || charCode > 57) {
    event.preventDefault();
    return false;
  }
  return true;
}
aadhaarNo: string = '';

formatAadhaar(event: any) {
  let value = event.target.value.replace(/\D/g, '');

  value = value.replace(/(\d{4})(?=\d)/g, '$1 ');

  this.aadhaarNo = value.substring(0, 14);
}

}
