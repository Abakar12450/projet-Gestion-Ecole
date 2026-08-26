import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LicenceGL } from './licence-gl';

describe('LicenceGL', () => {
  let component: LicenceGL;
  let fixture: ComponentFixture<LicenceGL>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LicenceGL]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LicenceGL);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
