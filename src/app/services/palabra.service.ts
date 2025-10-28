import { Injectable } from '@angular/core';

export interface Palabra {
  id: number;
  texto: string;
}

@Injectable({
  providedIn: 'root'
})
export class PalabraService {
  private palabras: Palabra[] = [];
  private nextId = 1;

  obtenerTodas(): Palabra[] {
    return this.palabras;
  }

  agregar(palabra: string) {
    this.palabras.push({ id: this.nextId++, texto: palabra });
  }

  eliminar(id: number) {
    this.palabras = this.palabras.filter(p => p.id !== id);
  }

  actualizar(id: number, nuevoTexto: string) {
    const palabra = this.palabras.find(p => p.id === id);
    if (palabra) palabra.texto = nuevoTexto;
  }
}
