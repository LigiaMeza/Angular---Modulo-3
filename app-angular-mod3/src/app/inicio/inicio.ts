import { Component, OnInit, Inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Juego, JuegosDbService } from '../services/juegos-db.service';
import { JuegosApiService } from '../services/juegos-api.service';
import { AuthService } from '../services/auth.service';
import { APP_CONFIG, AppConfig } from '../config/app.config';

@Component({
  selector: 'app-inicio',
  standalone: false,
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class Inicio implements OnInit {
  juegos$: Observable<Juego[]>;
  titulo = '';
  genero = '';
  juegosDexie: Juego[] = [];

  constructor(
    private store: Store<{ juegos: Juego[] }>,
    private apiService: JuegosApiService,
    private db: JuegosDbService,
    public auth: AuthService,
    @Inject(APP_CONFIG) public config: AppConfig
  ) {
    this.juegos$ = this.store.select('juegos');
  }

  ngOnInit(): void {
    this.apiService.obtenerTodos();
    this.cargarDesdeDexie();
  }

  guardar(): void {
    if (!this.titulo.trim() || !this.genero.trim()) return;
    this.apiService.agregarJuego(this.titulo, this.genero);
    this.titulo = '';
    this.genero = '';
    setTimeout(() => this.cargarDesdeDexie(), 300);
  }

  async cargarDesdeDexie(): Promise<void> {
    this.juegosDexie = await this.db.obtenerLocales();
  }
}
