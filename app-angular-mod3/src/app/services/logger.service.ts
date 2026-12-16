import { Injectable } from '@angular/core';

export abstract class LoggerBase {
  abstract registrar(mensaje: string): void;
}

@Injectable()
export class ConsolaLoggerService extends LoggerBase {
  registrar(mensaje: string): void {
    console.log('[LOG]:', mensaje);
  }
}

export class AuditoriaBase {
  auditar(accion: string): void {
    console.log('Auditoria base:', accion);
  }
}

@Injectable()
export class AuditoriaDetalladaService extends AuditoriaBase {
  override auditar(accion: string): void {
    console.log('Auditoria detallada (' + new Date().toLocaleTimeString() + '):', accion);
  }
}