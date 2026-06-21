import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnlineloanformComponent } from './onlineloanform.component';

describe('OnlineloanformComponent', () => {
  let component: OnlineloanformComponent;
  let fixture: ComponentFixture<OnlineloanformComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OnlineloanformComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OnlineloanformComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
