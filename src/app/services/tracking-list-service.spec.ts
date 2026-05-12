import { TestBed } from '@angular/core/testing';

import { TrackingListService } from './tracking-list-service';

describe('TrackingListService', () => {
  let service: TrackingListService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TrackingListService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
