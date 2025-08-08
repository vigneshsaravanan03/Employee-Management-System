import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Employeelogin } from './employeelogin';

describe('Employeelogin', () => {
  let component: Employeelogin;
  let fixture: ComponentFixture<Employeelogin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Employeelogin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Employeelogin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
