import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-e-commform',
  templateUrl: './e-commform.component.html',
  styleUrls: ['./e-commform.component.scss']
})
export class Ecommerse {
  title = 'e-commform-task4';
  @ViewChild('eform') eform!: NgForm
  onsubmit() {
    if (this.eform.invalid) {
      this.eform.control.markAllAsTouched()
    } else {
      this.eform.reset()
    }
  }
}
