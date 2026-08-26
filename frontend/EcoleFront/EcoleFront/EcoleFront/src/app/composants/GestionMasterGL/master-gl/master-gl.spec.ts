import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MasterGL } from './master-gl';

describe('MasterGL', () => {
  let component: MasterGL;
  let fixture: ComponentFixture<MasterGL>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MasterGL]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MasterGL);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
