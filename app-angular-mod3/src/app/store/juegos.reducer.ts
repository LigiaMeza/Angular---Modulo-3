import { createReducer, on } from '@ngrx/store';
import { Juego } from '../services/juegos-db.service';
import { cargarJuegos, agregarJuegoExitoso } from './juegos.actions';

export const initialState: Juego[] = [];

export const juegosReducer = createReducer(
  initialState,
  on(cargarJuegos, (state, { juegos }) => [...juegos]),
  on(agregarJuegoExitoso, (state, { juego }) => [...state, juego])
);