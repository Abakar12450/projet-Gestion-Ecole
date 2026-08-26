import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LicenceRI } from './licence-ri';

describe('LicenceRI', () => {
  let component: LicenceRI;
  let fixture: ComponentFixture<LicenceRI>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LicenceRI]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LicenceRI);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
