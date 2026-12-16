import { createAction, props } from '@ngrx/store';
import { Juego } from '../services/juegos-db.service';

export const cargarJuegos = createAction(
  '[Juegos] Cargar Lista',
  props<{ juegos: Juego[] }>()
);

export const agregarJuegoExitoso = createAction(
  '[Juegos] Agregar Exitoso',
  props<{ juego: Juego }>()
);