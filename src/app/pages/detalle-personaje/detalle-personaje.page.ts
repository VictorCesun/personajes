import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { PersonajesService } from '../../services/personaje';
import { Personaje } from '../../models/personaje.model';

@Component({
  selector: 'app-detalle-personaje',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './detalle-personaje.page.html',
  styleUrls: ['./detalle-personaje.page.scss'],
})
export class DetallePersonajePage implements OnInit {
  personaje?: Personaje;

  constructor(
  ) {}

  private route: ActivatedRoute = inject(ActivatedRoute);
  private personajesService: PersonajesService = inject(PersonajesService);

  ngOnInit() { // lo iba a cambiar pero si funciona no le muevas
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = idParam ? Number(idParam) : null;

    if (id !== null) {
      this.personaje = this.personajesService.getPersonaje(id);
    }
  }
}
