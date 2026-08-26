import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdmissionInter } from './admission-inter';

describe('AdmissionInter', () => {
  let component: AdmissionInter;
  let fixture: ComponentFixture<AdmissionInter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdmissionInter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdmissionInter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
