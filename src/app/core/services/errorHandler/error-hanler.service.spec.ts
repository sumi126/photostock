import { TestBed } from '@angular/core/testing';

import { ErrorHanlerService } from './error-hanler.service';

describe('ErrorHanlerService', () => {
  let service: ErrorHanlerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ErrorHanlerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
