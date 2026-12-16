import { Injectable, Inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Store } from '@ngrx/store';
import { APP_CONFIG, AppConfig } from '../config/app.config';
import { Juego, JuegosDbService } from './juegos-db.service';
import { cargarJuegos, agregarJuegoExitoso } from '../store/juegos.actions';
import { LoggerBase, AuditoriaBase } from './logger.service';

@Injectable({
  providedIn: 'root'
})
export class JuegosApiService {
  constructor(
    private http: HttpClient,
    private store: Store<{ juegos: Juego[] }>,
    private db: JuegosDbService,
    private logger: LoggerBase,
    private auditoria: AuditoriaBase,
    @Inject(APP_CONFIG) private config: AppConfig
  ) {}

  obtenerTodos(): void {
    this.http.get<Juego[]>(this.config.apiUrl).subscribe({
      next: (lista) => {
        this.logger.registrar('Juegos cargados desde la API');
        this.store.dispatch(cargarJuegos({ juegos: lista }));
      },
      error: (err) => console.error('Error al consultar API:', err)
    });
  }

  agregarJuego(titulo: string, genero: string): void {
    const nuevo = { titulo, genero };
    this.http.post<Juego>(this.config.apiUrl, nuevo).subscribe({
      next: async (juegoCreado) => {
        this.store.dispatch(agregarJuegoExitoso({ juego: juegoCreado }));
        await this.db.agregarLocal(juegoCreado);
        this.auditoria.auditar('Juego guardado en API, Redux y Dexie: ' + juegoCreado.titulo);
      },
      error: (err) => console.error('Error al guardar en API:', err)
    });
  }
}