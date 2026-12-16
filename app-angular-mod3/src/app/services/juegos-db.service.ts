import { Injectable } from '@angular/core';
import Dexie, { Table } from 'dexie';

export interface Juego {
  id?: number;
  titulo: string;
  genero: string;
  votos: number;
}

@Injectable({
  providedIn: 'root'
})
export class JuegosDbService extends Dexie {
  juegos!: Table<Juego, number>;

  constructor() {
    super('VideojuegosDB');
    this.version(1).stores({
      juegos: '++id, titulo, genero, votos'
    });
  }

  agregarLocal(juego: Juego): Promise<number> {
    return this.juegos.add(juego);
  }

  obtenerLocales(): Promise<Juego[]> {
    return this.juegos.toArray();
  }
}