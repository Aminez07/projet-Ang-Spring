import { TestBed } from '@angular/core/testing';

import { AudiolecteurService } from './audiolecteur.service';

describe('AudiolecteurService', () => {
  let service: AudiolecteurService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AudiolecteurService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
