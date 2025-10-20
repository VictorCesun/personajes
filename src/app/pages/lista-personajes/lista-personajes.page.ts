import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { PersonajesService } from '../../services/personaje';
import { Personaje } from '../../models/personaje.model';

@Component({
  selector: 'app-lista-personajes',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './lista-personajes.page.html',
  styleUrls: ['./lista-personajes.page.scss'],
})
export class ListaPersonajesPage implements OnInit {
  personajes: {nombre: string; alias: string 
}[] = [];


  constructor(
    private personajesService: PersonajesService,
    private router: Router
  ) {}

  ngOnInit() {
    this.personajes = this.personajesService.getPersonajes();
  }

  verDetalle(indice: number) {
  this.router.navigate(['/detalle-personaje', indice]);
}


}
