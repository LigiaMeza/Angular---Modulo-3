import { InjectionToken } from '@angular/core';

export interface AppConfig {
  apiUrl: string;
  nombreApp: string;
}

export const APP_CONFIG = new InjectionToken<AppConfig>('app.config');

export const CONFIG_DATA: AppConfig = {
  apiUrl: 'http://localhost:3000/api/juegos',
  nombreApp: 'Catalogo Gamer'
};