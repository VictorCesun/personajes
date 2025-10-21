import { Component, inject } from '@angular/core';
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
export class ListaPersonajesPage {
  public personajes: Personaje[] = []; 
  personajesMostrar: Personaje[] = [];
  cantidadMostrar = 10;
  indiceActual = 0;
  loadingController: any;

  constructor(
  ) {}

  private personajesService: PersonajesService = inject(PersonajesService);
  private router: Router = inject(Router);


  async ionViewWillEnter() { // este si lo cambie por necesidades del guion
    this.personajes = this.personajesService.getPersonajes();
    this.indiceActual +=10;
  }

  cargarMas() {
    const siguiente = this.personajes.slice(
      this.indiceActual,
      this.indiceActual + this.cantidadMostrar
    );
    this.personajesMostrar = this.personajesMostrar.concat(siguiente);
    this.indiceActual += this.cantidadMostrar;
  }

  verDetalle(indice: number) {
    this.router.navigate(['/detalle-personaje', indice]);
  }

  async showLoading(){
    const loading = await this.loadingController.create({
      message: 'Obteniendo personajes...',
    });

    loading.present();
    loading.dismiss();
  }
}
