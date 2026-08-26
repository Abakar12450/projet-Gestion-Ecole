import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeGroupe } from './liste-groupe';

describe('ListeGroupe', () => {
  let component: ListeGroupe;
  let fixture: ComponentFixture<ListeGroupe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeGroupe]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeGroupe);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
