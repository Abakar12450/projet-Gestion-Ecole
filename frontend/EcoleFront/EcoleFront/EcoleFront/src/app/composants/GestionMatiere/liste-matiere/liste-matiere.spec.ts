import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeMatiere } from './liste-matiere';

describe('ListeMatiere', () => {
  let component: ListeMatiere;
  let fixture: ComponentFixture<ListeMatiere>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeMatiere]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeMatiere);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
