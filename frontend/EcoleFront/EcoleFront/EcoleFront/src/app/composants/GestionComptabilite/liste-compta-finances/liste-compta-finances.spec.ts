import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeComptaFinances } from './liste-compta-finances';

describe('ListeComptaFinances', () => {
  let component: ListeComptaFinances;
  let fixture: ComponentFixture<ListeComptaFinances>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeComptaFinances]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeComptaFinances);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
