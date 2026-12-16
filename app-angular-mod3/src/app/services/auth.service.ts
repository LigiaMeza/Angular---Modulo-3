import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private logueado = false;

  iniciarSesion(): void {
    this.logueado = true;
  }

  cerrarSesion(): void {
    this.logueado = false;
  }

  estaLogueado(): boolean {
    return this.logueado;
  }
}