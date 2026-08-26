import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Listedisponibilite } from './listedisponibilite';

describe('Listedisponibilite', () => {
  let component: Listedisponibilite;
  let fixture: ComponentFixture<Listedisponibilite>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Listedisponibilite]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Listedisponibilite);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
