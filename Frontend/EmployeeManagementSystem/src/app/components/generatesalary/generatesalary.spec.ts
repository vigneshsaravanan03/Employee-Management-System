import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Generatesalary } from './generatesalary';

describe('Generatesalary', () => {
  let component: Generatesalary;
  let fixture: ComponentFixture<Generatesalary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Generatesalary]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Generatesalary);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
