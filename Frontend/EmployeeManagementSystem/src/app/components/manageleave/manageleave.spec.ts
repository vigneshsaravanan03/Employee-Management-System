import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Manageleave } from './manageleave';

describe('Manageleave', () => {
  let component: Manageleave;
  let fixture: ComponentFixture<Manageleave>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Manageleave]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Manageleave);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
