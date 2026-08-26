import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LicenceMarketing } from './licence-marketing';

describe('LicenceMarketing', () => {
  let component: LicenceMarketing;
  let fixture: ComponentFixture<LicenceMarketing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LicenceMarketing]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LicenceMarketing);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
