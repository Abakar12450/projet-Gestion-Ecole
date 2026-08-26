import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VieUniversitaire } from './vie-universitaire';

describe('VieUniversitaire', () => {
  let component: VieUniversitaire;
  let fixture: ComponentFixture<VieUniversitaire>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VieUniversitaire]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VieUniversitaire);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
