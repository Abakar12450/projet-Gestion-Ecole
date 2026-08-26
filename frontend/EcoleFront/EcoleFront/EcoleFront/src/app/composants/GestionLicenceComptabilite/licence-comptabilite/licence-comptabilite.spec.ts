import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LicenceComptabilite } from './licence-comptabilite';

describe('LicenceComptabilite', () => {
  let component: LicenceComptabilite;
  let fixture: ComponentFixture<LicenceComptabilite>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LicenceComptabilite]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LicenceComptabilite);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
