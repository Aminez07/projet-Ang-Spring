import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GererTitreComponent } from './gerer-titre.component';

describe('GererTitreComponent', () => {
  let component: GererTitreComponent;
  let fixture: ComponentFixture<GererTitreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GererTitreComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GererTitreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
