import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfilComponent } from './liste-profil'; // Changé de ListeProfil à ProfilComponent

describe('ProfilComponent', () => { // Changé le nom du describe
  let component: ProfilComponent; // Changé le type
  let fixture: ComponentFixture<ProfilComponent>; // Changé le type

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfilComponent] // Changé l'import
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfilComponent); // Changé le composant
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});