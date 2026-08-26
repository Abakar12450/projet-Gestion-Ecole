import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManagementProjets } from './management-projets';

describe('ManagementProjets', () => {
  let component: ManagementProjets;
  let fixture: ComponentFixture<ManagementProjets>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManagementProjets]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManagementProjets);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
