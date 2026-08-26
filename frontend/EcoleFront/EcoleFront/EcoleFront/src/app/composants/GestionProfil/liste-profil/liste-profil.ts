import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../Services/auth.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-liste-profil',
  imports: [CommonModule, RouterModule], // Retiré NgIf car déjà inclus dans CommonModule
  templateUrl: './liste-profil.html',
  styleUrls: ['./liste-profil.css']
})
export class ProfilComponent implements OnInit { // Nom correct du composant
  userProfile: any;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.userProfile$.subscribe(profile => {
      this.userProfile = profile;
    });
  }
}