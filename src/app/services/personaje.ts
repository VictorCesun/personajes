import { Injectable } from '@angular/core';
import { Personaje } from '../models/personaje.model';

@Injectable({
  providedIn: 'root'
})
export class PersonajesService {
  private personajes: Personaje[] = [
  { id: 1, nombre: 'Bulbasaur', alias: 'Seed Pokémon', equipo: 'Pokémon', poderPrincipal: 'Planta/Veneno', primeraAparicion: 1996 },
  { id: 2, nombre: 'Ivysaur', alias: 'Seed Pokémon', equipo: 'Pokémon', poderPrincipal: 'Planta/Veneno', primeraAparicion: 1996 },
  { id: 3, nombre: 'Venusaur', alias: 'Seed Pokémon', equipo: 'Pokémon', poderPrincipal: 'Planta/Veneno', primeraAparicion: 1996 },
  { id: 4, nombre: 'Charmander', alias: 'Lizard Pokémon', equipo: 'Pokémon', poderPrincipal: 'Fuego', primeraAparicion: 1996 },
  { id: 5, nombre: 'Charmeleon', alias: 'Flame Pokémon', equipo: 'Pokémon', poderPrincipal: 'Fuego', primeraAparicion: 1996 },
  { id: 6, nombre: 'Charizard', alias: 'Flame Pokémon', equipo: 'Pokémon', poderPrincipal: 'Fuego/Volador', primeraAparicion: 1996 },
  { id: 7, nombre: 'Squirtle', alias: 'Tiny Turtle Pokémon', equipo: 'Pokémon', poderPrincipal: 'Agua', primeraAparicion: 1996 },
  { id: 8, nombre: 'Wartortle', alias: 'Turtle Pokémon', equipo: 'Pokémon', poderPrincipal: 'Agua', primeraAparicion: 1996 },
  { id: 9, nombre: 'Blastoise', alias: 'Shellfish Pokémon', equipo: 'Pokémon', poderPrincipal: 'Agua', primeraAparicion: 1996 },
  { id: 10, nombre: 'Caterpie', alias: 'Worm Pokémon', equipo: 'Pokémon', poderPrincipal: 'Bicho', primeraAparicion: 1996 },
  { id: 11, nombre: 'Metapod', alias: 'Cocoon Pokémon', equipo: 'Pokémon', poderPrincipal: 'Bicho', primeraAparicion: 1996 },
  { id: 12, nombre: 'Butterfree', alias: 'Butterfly Pokémon', equipo: 'Pokémon', poderPrincipal: 'Bicho/Volador', primeraAparicion: 1996 },
  { id: 13, nombre: 'Weedle', alias: 'Hairy Pokémon', equipo: 'Pokémon', poderPrincipal: 'Bicho/Veneno', primeraAparicion: 1996 },
  { id: 14, nombre: 'Kakuna', alias: 'Cocoon Pokémon', equipo: 'Pokémon', poderPrincipal: 'Bicho/Veneno', primeraAparicion: 1996 },
  { id: 15, nombre: 'Beedrill', alias: 'Poison Bee Pokémon', equipo: 'Pokémon', poderPrincipal: 'Bicho/Veneno', primeraAparicion: 1996 },
  { id: 16, nombre: 'Pidgey', alias: 'Tiny Bird Pokémon', equipo: 'Pokémon', poderPrincipal: 'Normal/Volador', primeraAparicion: 1996 },
  { id: 17, nombre: 'Pidgeotto', alias: 'Bird Pokémon', equipo: 'Pokémon', poderPrincipal: 'Normal/Volador', primeraAparicion: 1996 },
  { id: 18, nombre: 'Pidgeot', alias: 'Bird Pokémon', equipo: 'Pokémon', poderPrincipal: 'Normal/Volador', primeraAparicion: 1996 },
  { id: 19, nombre: 'Rattata', alias: 'Mouse Pokémon', equipo: 'Pokémon', poderPrincipal: 'Normal', primeraAparicion: 1996 },
  { id: 20, nombre: 'Raticate', alias: 'Mouse Pokémon', equipo: 'Pokémon', poderPrincipal: 'Normal', primeraAparicion: 1996 },
  { id: 21, nombre: 'Spearow', alias: 'Tiny Bird Pokémon', equipo: 'Pokémon', poderPrincipal: 'Normal/Volador', primeraAparicion: 1996 },
  { id: 22, nombre: 'Fearow', alias: 'Beak Pokémon', equipo: 'Pokémon', poderPrincipal: 'Normal/Volador', primeraAparicion: 1996 },
  { id: 23, nombre: 'Ekans', alias: 'Snake Pokémon', equipo: 'Pokémon', poderPrincipal: 'Veneno', primeraAparicion: 1996 },
  { id: 24, nombre: 'Arbok', alias: 'Cobra Pokémon', equipo: 'Pokémon', poderPrincipal: 'Veneno', primeraAparicion: 1996 },
  { id: 25, nombre: 'Pikachu', alias: 'Mouse Pokémon', equipo: 'Pokémon', poderPrincipal: 'Eléctrico', primeraAparicion: 1996 },
  { id: 26, nombre: 'Raichu', alias: 'Mouse Pokémon', equipo: 'Pokémon', poderPrincipal: 'Eléctrico', primeraAparicion: 1996 },
  { id: 27, nombre: 'Sandshrew', alias: 'Mouse Pokémon', equipo: 'Pokémon', poderPrincipal: 'Tierra', primeraAparicion: 1996 },
  { id: 28, nombre: 'Sandslash', alias: 'Mouse Pokémon', equipo: 'Pokémon', poderPrincipal: 'Tierra', primeraAparicion: 1996 },
  { id: 29, nombre: 'Nidoran♀', alias: 'Poison Pin Pokémon', equipo: 'Pokémon', poderPrincipal: 'Veneno', primeraAparicion: 1996 },
  { id: 30, nombre: 'Nidorina', alias: 'Poison Pin Pokémon', equipo: 'Pokémon', poderPrincipal: 'Veneno', primeraAparicion: 1996 },
  { id: 31, nombre: 'Nidoqueen', alias: 'Drill Pokémon', equipo: 'Pokémon', poderPrincipal: 'Veneno/Tierra', primeraAparicion: 1996 },
  { id: 32, nombre: 'Nidoran♂', alias: 'Poison Pin Pokémon', equipo: 'Pokémon', poderPrincipal: 'Veneno', primeraAparicion: 1996 },
  { id: 33, nombre: 'Nidorino', alias: 'Poison Pin Pokémon', equipo: 'Pokémon', poderPrincipal: 'Veneno', primeraAparicion: 1996 },
  { id: 34, nombre: 'Nidoking', alias: 'Drill Pokémon', equipo: 'Pokémon', poderPrincipal: 'Veneno/Tierra', primeraAparicion: 1996 },
  { id: 35, nombre: 'Clefairy', alias: 'Fairy Pokémon', equipo: 'Pokémon', poderPrincipal: 'Hada', primeraAparicion: 1996 },
  { id: 36, nombre: 'Clefable', alias: 'Fairy Pokémon', equipo: 'Pokémon', poderPrincipal: 'Hada', primeraAparicion: 1996 },
  { id: 37, nombre: 'Vulpix', alias: 'Fox Pokémon', equipo: 'Pokémon', poderPrincipal: 'Fuego', primeraAparicion: 1996 },
  { id: 38, nombre: 'Ninetales', alias: 'Fox Pokémon', equipo: 'Pokémon', poderPrincipal: 'Fuego', primeraAparicion: 1996 },
  { id: 39, nombre: 'Jigglypuff', alias: 'Balloon Pokémon', equipo: 'Pokémon', poderPrincipal: 'Normal/Hada', primeraAparicion: 1996 },
  { id: 40, nombre: 'Wigglytuff', alias: 'Balloon Pokémon', equipo: 'Pokémon', poderPrincipal: 'Normal/Hada', primeraAparicion: 1996 },
  { id: 41, nombre: 'Zubat', alias: 'Bat Pokémon', equipo: 'Pokémon', poderPrincipal: 'Veneno/Volador', primeraAparicion: 1996 },
  { id: 42, nombre: 'Golbat', alias: 'Bat Pokémon', equipo: 'Pokémon', poderPrincipal: 'Veneno/Volador', primeraAparicion: 1996 },
  { id: 43, nombre: 'Oddish', alias: 'Weed Pokémon', equipo: 'Pokémon', poderPrincipal: 'Planta/Veneno', primeraAparicion: 1996 },
  { id: 44, nombre: 'Gloom', alias: 'Weed Pokémon', equipo: 'Pokémon', poderPrincipal: 'Planta/Veneno', primeraAparicion: 1996 },
  { id: 45, nombre: 'Vileplume', alias: 'Flower Pokémon', equipo: 'Pokémon', poderPrincipal: 'Planta/Veneno', primeraAparicion: 1996 },
  { id: 46, nombre: 'Paras', alias: 'Mushroom Pokémon', equipo: 'Pokémon', poderPrincipal: 'Bicho/Planta', primeraAparicion: 1996 },
  { id: 47, nombre: 'Parasect', alias: 'Mushroom Pokémon', equipo: 'Pokémon', poderPrincipal: 'Bicho/Planta', primeraAparicion: 1996 },
  { id: 48, nombre: 'Venonat', alias: 'Insect Pokémon', equipo: 'Pokémon', poderPrincipal: 'Bicho/Veneno', primeraAparicion: 1996 },
  { id: 49, nombre: 'Venomoth', alias: 'Poison Moth Pokémon', equipo: 'Pokémon', poderPrincipal: 'Bicho/Veneno', primeraAparicion: 1996 },
  { id: 50, nombre: 'Diglett', alias: 'Mole Pokémon', equipo: 'Pokémon', poderPrincipal: 'Tierra', primeraAparicion: 1996 }
  ];

constructor() {}

getPersonajes(): Personaje[] {
  return this.personajes;
}

  getPersonajesRango(inicio: number, fin: number): { nombre: string; alias: string }[] {
    return this.personajes.slice(inicio, fin).map(p => ({
      nombre: p.nombre,
      alias: p.alias
    }));
  }

  getPersonaje(indice: number): Personaje | undefined {
    if (indice >= 0 || indice < this.personajes.length) {
      return this.personajes[indice];
    }
    return undefined;
  }
}
