import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MasterComptabilite } from './master-comptabilite';

describe('MasterComptabilite', () => {
  let component: MasterComptabilite;
  let fixture: ComponentFixture<MasterComptabilite>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MasterComptabilite]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MasterComptabilite);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
