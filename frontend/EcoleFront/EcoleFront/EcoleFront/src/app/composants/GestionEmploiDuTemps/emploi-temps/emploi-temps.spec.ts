import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormsModule } from '@angular/forms';
import { EmploiTempsComponent } from './emploi-temps';

describe('EmploiTempsComponent', () => { // Nom du composant, pas du modèle
  let component: EmploiTempsComponent; // Type du composant
  let fixture: ComponentFixture<EmploiTempsComponent>; // Type du composant

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EmploiTempsComponent], // Déclaration du composant
      imports: [HttpClientTestingModule, FormsModule] // Modules nécessaires
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmploiTempsComponent); // Création du composant
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});