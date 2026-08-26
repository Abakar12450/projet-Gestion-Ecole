import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Listecalendrier } from './listecalendrier';

describe('Listecalendrier', () => {
  let component: Listecalendrier;
  let fixture: ComponentFixture<Listecalendrier>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Listecalendrier]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Listecalendrier);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
