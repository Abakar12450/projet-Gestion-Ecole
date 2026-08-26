import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MasterBD } from './master-bd';

describe('MasterBD', () => {
  let component: MasterBD;
  let fixture: ComponentFixture<MasterBD>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MasterBD]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MasterBD);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
