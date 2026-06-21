import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import { StudentformComponent } from './component/studentform/studentform.component';
import { EmployeeleaveComponent } from './component/employeeleave/employeeleave.component';
import { JobformComponent } from './component/jobform/jobform.component';
import { OnlineloanformComponent } from './component/onlineloanform/onlineloanform.component';
import { Ecommerse } from './component/e-commform/e-commform.component';

@NgModule({
  declarations: [
    AppComponent,
    StudentformComponent,
    EmployeeleaveComponent,
    JobformComponent,
    OnlineloanformComponent,
    Ecommerse
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatCardModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
