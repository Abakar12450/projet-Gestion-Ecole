import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LicenceBI } from './licence-bi';

describe('LicenceBI', () => {
  let component: LicenceBI;
  let fixture: ComponentFixture<LicenceBI>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LicenceBI]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LicenceBI);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
