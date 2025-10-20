import { Injectable } from '@angular/core';
import { Personaje } from '../models/personaje.model';

@Injectable({
  providedIn: 'root'
})
export class PersonajesService {
      private personajes: Personaje[] = [
    {
      id: 1,
      nombre: 'Natsu Dragneel',
      alias: 'Salamander',
      equipo: 'Fairy Tail',
      poderPrincipal: 'Magia de fuego',
      primeraAparicion: 2006
    },
    {
      id: 2,
      nombre: 'Lucy Heartfilia',
      alias: 'Celestial Spirit Mage',
      equipo: 'Fairy Tail',
      poderPrincipal: 'Magia de espíritus celestiales',
      primeraAparicion: 2006
    },
    {
      id: 3,
      nombre: 'Gray Fullbuster',
      alias: 'Ice Devil Slayer',
      equipo: 'Fairy Tail',
      poderPrincipal: 'Magia de hielo',
      primeraAparicion: 2006
    },
    {
      id: 4,
      nombre: 'Erza Scarlet',
      alias: 'Titania',
      equipo: 'Fairy Tail',
      poderPrincipal: 'Magia de reequipo / armaduras',
      primeraAparicion: 2006
    },
    {
      id: 5,
      nombre: 'Wendy Marvell',
      alias: 'Sky Dragon Slayer',
      equipo: 'Fairy Tail',
      poderPrincipal: 'Magia de dragón de viento',
      primeraAparicion: 2006
    }
  ];

constructor() {}

  // ✅ GET 1: Devuelve todos los personajes (solo nombre y alias)
  getPersonajes(): { nombre: string; alias: string }[] {
    return this.personajes.map(p => ({
      nombre: p.nombre,
      alias: p.alias
    }));
  }

  // ✅ GET 2: Devuelve un rango de personajes (inicio, fin)
  getPersonajesRango(inicio: number, fin: number): { nombre: string; alias: string }[] {
    return this.personajes.slice(inicio, fin).map(p => ({
      nombre: p.nombre,
      alias: p.alias
    }));
  }

  // ✅ GET 3: Devuelve un personaje completo según su índice
  getPersonaje(indice: number): Personaje | undefined {
    return this.personajes[indice];
  }
}
