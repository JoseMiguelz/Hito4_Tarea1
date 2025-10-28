import { Component } from '@angular/core';
import { PalabraService, Palabra } from '../../services/palabra.service';

@Component({
  selector: 'app-lista-palabras',
  templateUrl: './lista-palabras.component.html',
  styleUrls: ['./lista-palabras.component.css']
})
export class ListaPalabrasComponent {
  palabras: Palabra[] = [];
  palabraEditar: Palabra | null = null;

  constructor(private palabraService: PalabraService) {}

  ngOnInit() {
    this.palabras = this.palabraService.obtenerTodas();
  }

  eliminar(id: number) {
    this.palabraService.eliminar(id);
  }

  editar(palabra: Palabra) {
    this.palabraEditar = { ...palabra };
  }

  actualizar() {
    if (this.palabraEditar) {
      this.palabraService.actualizar(this.palabraEditar.id, this.palabraEditar.texto);
      this.palabraEditar = null;
    }
  }
}
