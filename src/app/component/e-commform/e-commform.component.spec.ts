import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ECommformComponent } from './e-commform.component';

describe('ECommformComponent', () => {
  let component: ECommformComponent;
  let fixture: ComponentFixture<ECommformComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ECommformComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ECommformComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
