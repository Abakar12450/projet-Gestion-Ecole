import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MasterSSIR } from './master-ssir';

describe('MasterSSIR', () => {
  let component: MasterSSIR;
  let fixture: ComponentFixture<MasterSSIR>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MasterSSIR]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MasterSSIR);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
