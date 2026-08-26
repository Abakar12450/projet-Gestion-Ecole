import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LicenceFinance } from './licence-finance';

describe('LicenceFinance', () => {
  let component: LicenceFinance;
  let fixture: ComponentFixture<LicenceFinance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LicenceFinance]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LicenceFinance);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
