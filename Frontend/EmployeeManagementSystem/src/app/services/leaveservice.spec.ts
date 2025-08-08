import { TestBed } from '@angular/core/testing';

import { Leaveservice } from './leaveservice';

describe('Leaveservice', () => {
  let service: Leaveservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Leaveservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
