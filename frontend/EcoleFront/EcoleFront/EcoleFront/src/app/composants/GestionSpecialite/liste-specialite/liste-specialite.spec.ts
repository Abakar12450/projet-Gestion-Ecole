import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeSpecialite } from './liste-specialite';

describe('ListeSpecialite', () => {
  let component: ListeSpecialite;
  let fixture: ComponentFixture<ListeSpecialite>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeSpecialite]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeSpecialite);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
