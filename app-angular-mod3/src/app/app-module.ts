import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { StoreModule } from '@ngrx/store';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Inicio } from './inicio/inicio';
import { PanelAdmin } from './panel-admin/panel-admin';

import { juegosReducer } from './store/juegos.reducer';
import { APP_CONFIG, CONFIG_DATA } from './config/app.config';
import {
  LoggerBase,
  ConsolaLoggerService,
  AuditoriaBase,
  AuditoriaDetalladaService
} from './services/logger.service';

@NgModule({
  declarations: [
    App,
    Inicio,
    PanelAdmin
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    StoreModule.forRoot({ juegos: juegosReducer })
  ],
  providers: [
    { provide: APP_CONFIG, useValue: CONFIG_DATA },
    { provide: LoggerBase, useClass: ConsolaLoggerService },
    AuditoriaDetalladaService,
    { provide: AuditoriaBase, useExisting: AuditoriaDetalladaService }
  ],
  bootstrap: [App]
})
export class AppModule {}