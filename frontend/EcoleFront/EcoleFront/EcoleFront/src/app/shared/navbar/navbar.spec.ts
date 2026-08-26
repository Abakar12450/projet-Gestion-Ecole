import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from './navbar';


describe('NavbarComponent', () => { // Correction du nom du composant dans la description
  let component: NavbarComponent; // Correction du type
  let fixture: ComponentFixture<NavbarComponent>; // Correction du type

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavbarComponent, RouterModule.forRoot([])] // Ajout de RouterModule
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavbarComponent); // Correction du nom du composant
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});