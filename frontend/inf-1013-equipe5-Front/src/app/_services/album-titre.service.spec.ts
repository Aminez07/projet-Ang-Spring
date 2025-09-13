import { TestBed } from '@angular/core/testing';

import { AlbumTitreService } from './album-titre.service';

describe('AlbumTitreService', () => {
  let service: AlbumTitreService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AlbumTitreService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
